import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-services-list',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './services-list.component.html',
  styleUrl: './services-list.component.css'
})
export class ServicesListComponent {
  dataService = inject(DataService);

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