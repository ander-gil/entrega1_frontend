import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contract-service',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './contract-service.component.html',
  styleUrl: './contract-service.component.css'
})
export class ContractServiceComponent {
  service = signal({
    id: 1,
    name: 'Desarrollo Web',
    price: 1200,
    description: 'Creamos sitios web modernos, responsivos y optimizados para SEO. Nuestro equipo utiliza las últimas tecnologías.',
    image: 'https://via.placeholder.com/300x200/007bff/ffffff?text=Desarrollo+Web'
  });

  contractData = {
    customerName: '',
    email: '',
    phone: '',
    company: '',
    quantity: 1,
    startDate: '',
    requirements: '',
    acceptTerms: false
  };

  isSubmitting = signal(false);
  contractSubmitted = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    const serviceId = this.route.snapshot.paramMap.get('id');
    if (serviceId) {
      this.loadService(parseInt(serviceId));
    }
  }

  loadService(id: number) {
    const services = [
      { id: 1, name: 'Desarrollo Web', price: 1200, description: 'Creamos sitios web modernos, responsivos y optimizados para SEO.', image: 'https://via.placeholder.com/300x200/007bff/ffffff?text=Desarrollo+Web' },
      { id: 2, name: 'Aplicaciones Móviles', price: 2500, description: 'Apps nativas para iOS y Android con las últimas tecnologías.', image: 'https://via.placeholder.com/300x200/28a745/ffffff?text=Apps+Moviles' },
      { id: 3, name: 'Cloud Computing', price: 800, description: 'Soluciones en la nube escalables y seguras para tu negocio.', image: 'https://via.placeholder.com/300x200/17a2b8/ffffff?text=Cloud+Computing' }
    ];

    const foundService = services.find(s => s.id === id);
    if (foundService) {
      this.service.set(foundService);
    }
  }

  totalAmount = signal(1200);

  updateTotal() {
    const total = this.service().price * this.contractData.quantity;
    this.totalAmount.set(total);
  }

  getMinDate(): string {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }

  submitContract() {
    if (!this.contractData.acceptTerms) return;

    this.isSubmitting.set(true);

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.contractSubmitted.set(true);

      setTimeout(() => {
        this.router.navigate(['/services']);
      }, 5000);
    }, 2000);
  }
}