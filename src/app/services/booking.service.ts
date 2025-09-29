import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Booking } from '../model/booking';

const URL_APP = environment.URL_APP;

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private http = inject(HttpClient);

  constructor() { }

  postBooking(booking: Booking) {
      return this.http.post<any>(`${URL_APP}/bookings/listAvailable`, booking, { observe: 'response' })
    }
}
