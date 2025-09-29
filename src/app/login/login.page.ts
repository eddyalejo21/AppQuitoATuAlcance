import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { personOutline, lockClosedOutline, carOutline, keyOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserToken } from '../model/userToken';
import { AlertController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule, RouterModule]
})

export class LoginPage implements OnInit {

  private router = inject(Router);
  private authService = inject(AuthService);
  private alertCtrl = inject(AlertController)
  private loadingCtrl = inject(LoadingController)

  formGroup: FormGroup;

  constructor() {
    addIcons({
      'person-outline': personOutline,
      'lock-closed-outline': lockClosedOutline,
      'car-outline': carOutline,
      'key-outline': keyOutline
    });

    this.formGroup = new FormGroup({
      correo: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    });
  }

  ngOnInit() {
  }

  async login() {
    if (this.formGroup.invalid) {
      this.showAlert('Error', 'Formulario inválido. Complete todos los campos.');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Iniciando sesión...',
    });
    await loading.present();

    const userToken: UserToken = this.formGroup.value;
    const result = await this.authService.postAuthentication(userToken);

    await loading.dismiss();

    if (result.ok) {
      // 🚀 Login correcto → ir a verify page
      this.router.navigate(['/verify-login'], {
        queryParams: {
          correo: this.formGroup.value.correo
        }
      });
    } else {
      if (result.message === 'La cuenta no ha sido activada' && result.data) {
        const alert = await this.alertCtrl.create({
          header: 'Cuenta no activada',
          message: 'Tu cuenta no está activada. Presiona Activar para continuar.',
          buttons: [
            {
              text: 'Activar',
              handler: async () => {
                // 🚀 llamar a la API para reenviar el token
                const resend = await this.authService.resendToken(result.data.correo);

                if (resend.ok) {
                  const successAlert = await this.alertCtrl.create({
                    header: 'Token reenviado',
                    message: resend.message,
                    buttons: ['OK']
                  });
                  await successAlert.present();
                } else {
                  this.showAlert('Error', resend.message);
                }

                // redirigir a verify con correo + token
                this.router.navigate(['/verify'], {
                  queryParams: {
                    correo: result.data.correo,
                    token: result.data.token
                  }
                });
              }
            }
          ]
        });
        await alert.present();
      } else if (
        result.message === 'Credenciales inválidas' ||
        result.message === 'Usuario no encontrado' ||
        result.message === 'Error interno del servidor'
      ) {
        // ❌ Mostrar alert en casos de error conocidos
        this.showAlert('Acceso incorrecto', result.message);
      } else {
        // 🔄 Fallback para cualquier otro error inesperado
        this.showAlert('Error', result.message || 'Ha ocurrido un error inesperado.');
      }
    }
  }

  private async showAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: ['OK'],
    });
    await alert.present();
  }

  goLogon() {
    this.router.navigate(['/register']);
  }

}
