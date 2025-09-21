import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="padding: 40px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px;">
        <h1 style="color: #333; margin: 0;">Panel de Administración</h1>
        <button (click)="logout()" style="background: #dc3545; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer;">
          Cerrar Sesión
        </button>
      </div>


      <!-- Servicios -->
      <div style="background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
          <h2 style="color: #333; margin: 0;">Gestión de Servicios</h2>
          <button (click)="showAddForm.set(!showAddForm())" style="background: #28a745; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer;">
            @if (showAddForm()) {
              ✕ Cancelar
            } @else {
              + Agregar Servicio
            }
          </button>
        </div>

        <!-- Formulario para agregar/editar -->
        @if (showAddForm()) {
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin: 0 0 20px 0; color: #333;">
              @if (editingService()) {
                Editar Servicio
              } @else {
                Nuevo Servicio
              }
            </h3>
            <form (ngSubmit)="saveService()" #serviceForm="ngForm" style="display: grid; gap: 15px;">
              <input
                type="text"
                [value]="newService.name"
                (input)="newService.name = $any($event.target).value"
                name="name"
                placeholder="Nombre del servicio"
                required
                style="padding: 10px; border: 1px solid #ddd; border-radius: 4px;"
              >
              <select
                [value]="newService.category"
                (change)="newService.category = $any($event.target).value"
                name="category"
                required
                style="padding: 10px; border: 1px solid #ddd; border-radius: 4px;"
              >
                <option value="">Seleccionar categoría</option>
                <option value="Desarrollo">Desarrollo</option>
                <option value="Cloud">Cloud</option>
                <option value="IA">IA</option>
                <option value="Seguridad">Seguridad</option>
              </select>
              <input
                type="number"
                [value]="newService.price"
                (input)="newService.price = +$any($event.target).value || 0"
                name="price"
                placeholder="Precio"
                required
                style="padding: 10px; border: 1px solid #ddd; border-radius: 4px;"
              >
              <input
                type="number"
                [value]="newService.originalPrice"
                (input)="newService.originalPrice = +$any($event.target).value || 0"
                name="originalPrice"
                placeholder="Precio original (para promociones)"
                style="padding: 10px; border: 1px solid #ddd; border-radius: 4px;"
              >
              <textarea
                [value]="newService.description"
                (input)="newService.description = $any($event.target).value"
                name="description"
                placeholder="Descripción"
                required
                rows="3"
                style="padding: 10px; border: 1px solid #ddd; border-radius: 4px;"
              ></textarea>
              <input
                type="url"
                [value]="newService.image"
                (input)="newService.image = $any($event.target).value"
                name="image"
                placeholder="URL de la imagen"
                required
                style="padding: 10px; border: 1px solid #ddd; border-radius: 4px;"
              >
              <label style="display: flex; align-items: center; cursor: pointer;">
                <input
                  type="checkbox"
                  [checked]="newService.promotion"
                  (change)="newService.promotion = $any($event.target).checked"
                  name="promotion"
                  style="margin-right: 8px; transform: scale(1.2);"
                >
                Servicio en promoción
              </label>
              <div style="display: flex; gap: 10px;">
                <button
                  type="submit"
                  [disabled]="!serviceForm.valid || isSaving()"
                  style="background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer;"
                  [style.opacity]="!serviceForm.valid || isSaving() ? '0.5' : '1'"
                >
                  @if (isSaving()) {
                    Guardando...
                  } @else if (editingService()) {
                    Actualizar
                  } @else {
                    Guardar
                  }
                </button>
                <button type="button" (click)="cancelEdit()" style="background: #6c757d; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer;">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        }

        <!-- Lista de servicios -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
          @for (service of services(); track service.id; let i = $index) {
            <div style="border: 1px solid #ddd; border-radius: 8px; padding: 15px; position: relative;">
              @if (service.promotion) {
                <div style="position: absolute; top: 10px; right: 10px; background: #ff4757; color: white; padding: 4px 8px; border-radius: 10px; font-size: 0.8rem;">
                  PROMOCIÓN
                </div>
              }
              <img [src]="service.image" [alt]="service.name" style="width: 100%; height: 120px; object-fit: cover; border-radius: 4px; margin-bottom: 10px;">
              <h4 style="margin: 0 0 5px 0; color: #333;">{{service.name}}</h4>
              <p style="margin: 0 0 5px 0; color: #007bff; font-size: 0.9rem; text-transform: uppercase;">{{service.category}}</p>
              @if (service.promotion) {
                <div style="margin: 5px 0;">
                  <span style="color: #999; text-decoration: line-through; font-size: 0.9rem;">\${{service.originalPrice}}</span>
                  <span style="color: #ff4757; margin-left: 8px; font-weight: bold;">\${{service.price}}</span>
                </div>
              } @else {
                <p style="margin: 0 0 5px 0; color: #007bff; font-weight: bold;">\${{service.price}}</p>
              }
              <p style="margin: 0 0 15px 0; color: #666; font-size: 0.9rem; line-height: 1.4;">{{service.description}}</p>
              <div style="display: flex; gap: 10px;">
                <button (click)="editService(service, i)" style="flex: 1; background: #17a2b8; color: white; padding: 8px; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                  ✏️ Editar
                </button>
                <button (click)="deleteService(i)" style="flex: 1; background: #dc3545; color: white; padding: 8px; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          } @empty {
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #666;">
              <h3>No hay servicios disponibles</h3>
              <p>Agrega el primer servicio usando el botón "Agregar Servicio"</p>
            </div>
          }
        </div>

      </div>
    </div>
  `
})
export class AdminComponent {
  dataService = inject(DataService);
  services = this.dataService.services;

  showAddForm = signal(false);
  editingService = signal<any>(null);
  editingIndex = signal(-1);
  isSaving = signal(false);

  newService = {
    id: 0,
    name: '',
    category: '',
    price: 0,
    originalPrice: 0,
    description: '',
    image: '',
    promotion: false
  };


  constructor(private router: Router) {
    if (!localStorage.getItem('isLoggedIn')) {
      this.router.navigate(['/login']);
    }
  }

  editService(service: any, index: number) {
    this.editingService.set({ ...service });
    this.editingIndex.set(index);
    this.newService = { ...service };
    this.showAddForm.set(true);
  }

  saveService() {
    this.isSaving.set(true);

    setTimeout(() => {
      if (this.editingService()) {
        this.dataService.updateService({ ...this.newService });
      } else {
        this.dataService.addService({ ...this.newService });
      }

      this.cancelEdit();
      this.isSaving.set(false);
    }, 1000);
  }

  deleteService(index: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este servicio?')) {
      const service = this.services()[index];
      this.dataService.deleteService(service.id);
    }
  }

  cancelEdit() {
    this.showAddForm.set(false);
    this.editingService.set(null);
    this.editingIndex.set(-1);
    this.newService = {
      id: 0,
      name: '',
      category: '',
      price: 0,
      originalPrice: 0,
      description: '',
      image: '',
      promotion: false
    };
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/login']);
  }
}