import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ServicesListComponent } from './components/services-list/services-list.component';
import { ServiceDetailComponent } from './components/service-detail/service-detail.component';
import { ContractServiceComponent } from './components/contract-service/contract-service.component';
import { LoginComponent } from './components/login/login.component';
import { AdminComponent } from './components/admin/admin.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'TechSolutions - Inicio'
  },
  {
    path: 'services',
    component: ServicesListComponent,
    title: 'TechSolutions - Servicios'
  },
  {
    path: 'service/:id',
    component: ServiceDetailComponent,
    title: 'TechSolutions - Detalle del Servicio'
  },
  {
    path: 'contract/:id',
    component: ContractServiceComponent,
    title: 'TechSolutions - Contratar Servicio'
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'TechSolutions - Login'
  },
  {
    path: 'admin',
    component: AdminComponent,
    title: 'TechSolutions - Panel de Administración'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];