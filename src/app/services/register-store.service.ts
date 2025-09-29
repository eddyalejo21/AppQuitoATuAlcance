import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RegisterStoreService {

  private data: any = {};

  setPartialData(partial: any) {
    this.data = { ...this.data, ...partial };
  }

  getData() {
    return this.data;
  }

  clear() {
    this.data = {};
  }
}
