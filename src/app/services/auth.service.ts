import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { UserToken } from '../model/userToken';
import { firstValueFrom } from 'rxjs';
import { Storage } from '@ionic/storage-angular';
import { TokenPayload } from '../model/token';
import { jwtDecode } from 'jwt-decode';

const URL_APP = environment.URL_APP;

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private storage = inject(Storage);
  private _storage: Storage | null = null;

  constructor() {
    this.initStorage();
  }

  private async initStorage() {
    if (!this._storage) {
      this._storage = await this.storage['create']();
    }
  }

  async postAuthentication(userToken: UserToken): Promise<{ ok: boolean; message: string; data?: any }> {
    try {
      const resp: any = await firstValueFrom(
        this.http.post(`${URL_APP}/auth`, userToken)
      );

      if (resp.status === 200) {
        // ✅ Solo devolvemos estado y mensaje
        return { ok: true, message: resp.message || 'Inicio de sesión exitoso' };
      }

      return { ok: false, message: resp.message || 'Credenciales inválidas' };
    } catch (error: any) {
      console.error('Error autenticando usuario', error);
      const backendMessage = error?.error?.message || 'Error de conexión con el servidor';
      const backendData = error?.error?.data;
      return { ok: false, message: backendMessage, data: backendData };
    }
  }

  async resendToken(correo: string): Promise<{ ok: boolean; message: string }> {
    try {
      const resp: any = await firstValueFrom(
        this.http.get(`${URL_APP}/auth/resend-token?correo=${correo}`)
      );

      return { ok: true, message: resp.message || 'Token reenviado con éxito' };
    } catch (error: any) {
      console.error('Error reenviando token', error);
      const backendMessage = error?.error?.message || 'No se pudo reenviar el token';
      return { ok: false, message: backendMessage };
    }
  }

  async getToken(): Promise<string | null> {
    await this.initStorage();
    return this._storage?.['get']('token') || null;
  }

  async getUserData(): Promise<TokenPayload | null> {
    const token = await this.getToken();
    if (!token) return null;

    try {
      return jwtDecode<TokenPayload>(token);
    } catch (error) {
      console.error('Error decodificando token:', error);
      return null;
    }
  }

  async logout() {
    await this.storage.create();
    await this.storage.remove('token');
  }
}
