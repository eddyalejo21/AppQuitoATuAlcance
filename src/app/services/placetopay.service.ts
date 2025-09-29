import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { InitSession, PlacetoPayResponse } from '../model/session';
import { VerifyResponse } from '../model/verify';
import { Booking } from '../model/booking';

const URL_APP = environment.URL_APP;

@Injectable({
  providedIn: 'root'
})
export class PlacetopayService {

  private http = inject(HttpClient);

  constructor() { }

  postCreateSession(payload: InitSession) {
    return this.http.post<PlacetoPayResponse>(`${URL_APP}/payments/createSession`, payload, { observe: 'response' });
  }

  postSearchSession(requestId : number, payload: Booking) {
    return this.http.post<VerifyResponse>(`${URL_APP}/payments/verifyPayment/${requestId}`, payload);
  }


}
