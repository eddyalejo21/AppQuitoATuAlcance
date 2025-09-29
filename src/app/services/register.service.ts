import { HttpClient } from '@angular/common/http';
import { NavController } from '@ionic/angular';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { RegistroPersona } from '../model/registroPersona';
import { VerifyAcount } from '../model/verifyAcount';
import { UsuarioResponse } from '../model/profildata';
import { UpdateUser } from '../model/modifyUser';

const URL_APP = environment.URL_APP;

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  private http = inject(HttpClient);

  constructor() { }

  checkEmailExists(email: string) {
    return this.http.get<{ data: boolean }>(`${URL_APP}/users/exists?correo=${email}`);
  }

  getUserData(email: string) {
    return this.http.get<any>(`${URL_APP}/users/getUser/${email}`);
  }

  postUpdateUser(user: UpdateUser){
    return this.http.post<any>(`${URL_APP}/users/actualizarNickname`, user, { observe: 'response' })
  }

  postRegistrarUsuario(registroPersona: RegistroPersona) {
    return this.http.post<any>(`${URL_APP}/users/register`, registroPersona, { observe: 'response' })
  }

  postVerifyAccount(verifyAccount: VerifyAcount) {
    return this.http.post<any>(`${URL_APP}/users/verify`, verifyAccount, { observe: 'response' })
  }


}
