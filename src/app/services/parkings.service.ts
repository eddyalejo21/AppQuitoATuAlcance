import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

const URL_APP = environment.URL_APP;

@Injectable({
  providedIn: 'root'
})
export class ParkingsService {

  private http = inject(HttpClient);

  constructor() { }

  getParkingsGroup() {
    return this.http.get<any>(`${URL_APP}/parkings/listGroups`);
  }

  getParkingByGrupId(id: number) {
    return this.http.get<any>(`${URL_APP}/parkings/${id}`);
  }
}
