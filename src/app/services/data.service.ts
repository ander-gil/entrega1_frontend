import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Service } from '../models/service.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private servicesSubject = new BehaviorSubject<Service[]>([]);
  public services$ = this.servicesSubject.asObservable();

  private servicesSignal = signal<Service[]>([]);
  public services = this.servicesSignal.asReadonly();

  constructor(private http: HttpClient) {
    this.loadServices();
  }

  private loadServices(): void {
    this.http.get<Service[]>('/assets/data/services.json').subscribe(services => {
      this.servicesSubject.next(services);
      this.servicesSignal.set(services);
    });
  }

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>('/assets/data/services.json');
  }

  getServiceById(id: number): Service | undefined {
    return this.servicesSignal().find(service => service.id === id);
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('/assets/data/users.json');
  }

  addService(service: Service): void {
    const currentServices = this.servicesSignal();
    const newId = Math.max(...currentServices.map(s => s.id)) + 1;
    const newService = { ...service, id: newId };
    const updatedServices = [...currentServices, newService];

    this.servicesSignal.set(updatedServices);
    this.servicesSubject.next(updatedServices);
  }

  updateService(updatedService: Service): void {
    const currentServices = this.servicesSignal();
    const updatedServices = currentServices.map(service =>
      service.id === updatedService.id ? updatedService : service
    );

    this.servicesSignal.set(updatedServices);
    this.servicesSubject.next(updatedServices);
  }

  deleteService(id: number): void {
    const currentServices = this.servicesSignal();
    const updatedServices = currentServices.filter(service => service.id !== id);

    this.servicesSignal.set(updatedServices);
    this.servicesSubject.next(updatedServices);
  }
}