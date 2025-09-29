import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

const URL_APP = environment.URL_APP;

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private http = inject(HttpClient);

  getTransactions(email: string) {
    return this.http.get<any>(`${URL_APP}/transactions/getTransactions/${email}`);
  }
  
}
