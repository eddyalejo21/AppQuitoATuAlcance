import { Component, OnInit, QueryList, ViewChildren, AfterViewInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NavController } from '@ionic/angular';
import { IonInput } from '@ionic/angular/standalone';
import { RegisterService } from 'src/app/services/register.service';
import { ActivatedRoute } from '@angular/router';
import { AlertsService } from 'src/app/services/alerts.service';

@Component({
  selector: 'app-verify',
  templateUrl: './verify.page.html',
  styleUrls: ['./verify.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class VerifyPage implements OnInit, AfterViewInit {

  private registerService = inject(RegisterService);
  private route = inject(ActivatedRoute);
  private alertsService = inject(AlertsService);
  private navController = inject(NavController);

  code: string = '';
  correo: string | null = null;
  token: string | null = null;

  // array para mostrar cada caja
  digits: string[] = ['', '', '', '', '', ''];

  // referencia al ion-input único
  @ViewChild('singleInput', { read: IonInput }) input!: IonInput;

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.correo = params['correo'] || null;
      this.token = params['token'] || null;
    });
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
  verifyToken() {
    console.log('Token a verificar:', this.code);

    const payload = {
      correo: this.correo, //aqui falta el correo
      token: this.code
    };

    this.registerService.postVerifyAccount(payload).subscribe({
      next: (resp) => {
        if (resp.ok) {
          this.alertsService.alertaSimple('Verificacion', resp.body['message']);
          this.navController.navigateRoot('/login');
        }
      },
      error: (err) => {
        console.error('Error en la verificación:', err);
        const mensaje = err.error?.message || 'Ocurrió un error inesperado';
        this.alertsService.alertaSimple('Algo ha fallado', mensaje);
      },
    });
  }

  // Reenviar token por correo
  resendCode() {
    console.log('Reenviar token...');
    // TODO: Llamar a tu endpoint que genera y envía el token
  }

  // click sobre cajas para enfocar el input
  onBoxesClick() {
    this.focusInput();
  }
}