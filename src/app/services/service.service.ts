import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Servicio } from '../model/servicio';

const URL_APP = environment.URL_APP;

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  private http = inject(HttpClient);

  constructor() { }

  getServiceApp(codigo: string) {
    return this.http.get<{ data: Servicio }>(`${URL_APP}/service/getService?codigo=${codigo}`);
  }
}
