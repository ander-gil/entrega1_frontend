import { Component, signal, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.css'
})
export class ServiceDetailComponent {
  dataService = inject(DataService);
  selectedQuantity = signal(1);

  currentService = computed(() => {
    const id = parseInt(this.route.snapshot.paramMap.get('id') || '0');
    return this.dataService.getServiceById(id) || null;
  });

  relatedServices = computed(() => {
    const current = this.currentService();
    if (!current) return [];

    return this.dataService.services()
      .filter(service => service.id !== current.id && service.category === current.category)
      .slice(0, 3);
  });

  getTotalPrice = computed(() => {
    const service = this.currentService();
    return service ? service.price * this.selectedQuantity() : 0;
  });

  constructor(private route: ActivatedRoute) {}

  getFeatures(category: string): string[] {
    const features = {
      'Desarrollo': [
        'Diseño responsivo y moderno',
        'Optimización SEO incluida',
        'Panel de administración',
        'Soporte técnico 6 meses',
        'Hosting gratuito primer año',
        'Certificado SSL incluido'
      ],
      'Cloud': [
        'Alta disponibilidad 99.9%',
        'Escalabilidad automática',
        'Backup diario automático',
        'Monitoreo 24/7',
        'Migración sin downtime',
        'Soporte técnico premium'
      ],
      'IA': [
        'Algoritmos personalizados',
        'Machine Learning avanzado',
        'Procesamiento en tiempo real',
        'Análisis predictivo',
        'Dashboard de métricas',
        'Entrenamiento continuo'
      ],
      'Seguridad': [
        'Auditoría de seguridad completa',
        'Implementación de firewall',
        'Monitoreo de amenazas',
        'Backup cifrado',
        'Capacitación del equipo',
        'Certificaciones de cumplimiento'
      ]
    };

    return features[category as keyof typeof features] || [
      'Tecnología de última generación',
      'Soporte técnico especializado',
      'Implementación profesional',
      'Documentación completa',
      'Garantía de calidad',
      'Escalabilidad asegurada'
    ];
  }

  onMouseEnter(event: Event, color: string) {
    const target = event.target as HTMLElement;
    if (target) {
      target.style.background = color;
    }
  }

  onMouseLeave(event: Event, color: string) {
    const target = event.target as HTMLElement;
    if (target) {
      target.style.background = color;
    }
  }

  onMouseEnterTransform(event: Event, transform: string) {
    const target = event.target as HTMLElement;
    if (target) {
      target.style.transform = transform;
    }
  }

  onMouseLeaveTransform(event: Event, transform: string) {
    const target = event.target as HTMLElement;
    if (target) {
      target.style.transform = transform;
    }
  }
}