import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CrossingsResponse } from '../model/crossings';

const URL_APP = environment.URL_APP;

@Injectable({
  providedIn: 'root'
})
export class PeajeService {

  private http = inject(HttpClient);

  getCrossingsByPlate(placa: string) {
    return this.http.get<CrossingsResponse>(`${URL_APP}/crossings/listCrossings/${placa}`);
  }
   
}
