import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { NavController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Storage } from '@ionic/storage-angular';
import { IonInput } from '@ionic/angular/standalone';
import { RegisterService } from 'src/app/services/register.service';
import { ActivatedRoute } from '@angular/router';
import { AlertsService } from 'src/app/services/alerts.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-verify-login',
  templateUrl: './verify-login.page.html',
  styleUrls: ['./verify-login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class VerifyLoginPage implements OnInit {

  private registerService = inject(RegisterService);
  private route = inject(ActivatedRoute);
  private alertsService = inject(AlertsService);
  private navController = inject(NavController);
  private storage = inject(Storage);
  private loadingCtrl = inject(LoadingController);

  code: string = '';
  correo: string | null = null;
  token: string | null = null;

  // array para mostrar cada caja
  digits: string[] = ['', '', '', '', '', ''];

  // referencia al ion-input único
  @ViewChild('singleInput', { read: IonInput }) input!: IonInput;

  async ngOnInit() {
    await this.storage.create();
    this.route.queryParams.subscribe(params => {
      this.correo = params['correo'] || null;
    });
    console.log('Correo', this.correo);
  }

  ngAfterViewInit() {
    // darle tiempo al render y luego enfocar
    setTimeout(() => this.focusInput(), 200);
  }

  // enfocar el input
  focusInput() {
    if (!this.input) return;
    // setFocus() es asíncrono en Ionic
    this.input.setFocus().catch(() => {
      // fallback: intentar obtener el elemento nativo
      this.input.getInputElement().then(el => el.focus()).catch(() => { });
    });
  }

  // manejar escritura / ionInput
  onInput(ev: any) {
    let val = (ev?.detail?.value ?? ev?.target?.value ?? '').toString();
    // solo dígitos
    val = val.replace(/\D/g, '');
    // máximo 6
    if (val.length > 6) val = val.slice(0, 6);

    this.code = val;
    this.syncDigits();

    // si está completo, ejecutar verificación automáticamente
    if (this.code.length === 6) {
      // pequeño delay para que UI se actualice
      setTimeout(() => this.verifyToken(), 50);
    }
  }

  // manejar pegado
  onPaste(ev: ClipboardEvent) {
    const text = ev.clipboardData?.getData('text') ?? '';
    const onlyDigits = text.replace(/\D/g, '').slice(0, 6);
    if (onlyDigits) {
      ev.preventDefault();
      this.code = onlyDigits;
      this.syncDigits();
      if (this.code.length === 6) {
        setTimeout(() => this.verifyToken(), 50);
      }
    }
  }

  // actualizar arreglo que muestra las cajas
  private syncDigits() {
    for (let i = 0; i < 6; i++) {
      this.digits[i] = this.code[i] ?? '';
    }
  }

  // llamada cuando el usuario pulsa el botón Verificar
  async verifyToken() {
    const payload = {
      correo: this.correo,
      token: this.code
    };

    this.registerService.postVerifyAccount(payload).subscribe({
      next: async (resp) => {
        if (resp.ok && resp.body?.data?.token) {
          const jwt = resp.body.data.token;

          // ✅ Guardar el token en Storage
          await this.storage.set('token', jwt);
          console.log('Token almacenado:', jwt);

          // ✅ Mostrar loading durante 2 segundos
          const loading = await this.loadingCtrl.create({
            message: 'Iniciando sesión...',
            duration: 2000, // 2 segundos
            spinner: 'crescent'
          });

          await loading.present();

          // esperar a que cierre el loading antes de navegar
          await loading.onDidDismiss();
          this.navController.navigateRoot('/home');
        } else {
          this.alertsService.alertaSimple('Verificación', 'El código no es válido.');
        }
      },
      error: (err) => {
        console.error('Error en la verificación:', err);
        const mensaje = err.error?.message || 'Ocurrió un error inesperado';
        this.alertsService.alertaSimple('Algo ha fallado', mensaje);
      },
    });
  }

  // click sobre cajas para enfocar el input
  onBoxesClick() {
    this.focusInput();
  }

}
