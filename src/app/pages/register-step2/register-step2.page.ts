import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { callOutline, idCardOutline, personAddOutline, personOutline } from 'ionicons/icons';
import { RegisterStoreService } from 'src/app/services/register-store.service';
import { RegisterService } from 'src/app/services/register.service';
import { AlertsService } from 'src/app/services/alerts.service';

@Component({
  selector: 'app-register-step2',
  templateUrl: './register-step2.page.html',
  styleUrls: ['./register-step2.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class RegisterStep2Page {

  private navController = inject(NavController);
  private fb = inject(FormBuilder);
  private store = inject(RegisterStoreService);
  private registerService = inject(RegisterService);
  private alertsService = inject(AlertsService);

  formGroup: FormGroup;

  constructor() {
    addIcons({
      'person-outline': personOutline,
      'call-outline': callOutline,
      'id-card-outline': idCardOutline,
      'person-add-outline': personAddOutline,
    });

    this.formGroup = this.fb.group({
      identificacion: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.maxLength(10)]],
      nombre: ['', [Validators.required, Validators.maxLength(30)]],
      apellidos: ['', [Validators.required, Validators.maxLength(30)]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.maxLength(10)]],
      nickname: ['', [Validators.required, Validators.maxLength(15)]],
    });
  }

  save() {
    if (this.formGroup.invalid) return;

    const step1Data = this.store.getData();

    const payload = {
      identificacion: this.formGroup.value.identificacion,
      nombre: `${this.formGroup.value.nombre} ${this.formGroup.value.apellidos}`,
      telefono: this.formGroup.value.telefono,
      nickname: this.formGroup.value.nickname,
      correo: step1Data.correo,
      clave: step1Data.clave,
    };

    this.registerService.postRegistrarUsuario(payload).subscribe({
      next: (resp) => {
        if (resp.ok) {
          this.alertsService.alertaSimple('Registrado', resp.body['message']);
          this.store.clear();
          // this.navController.navigateRoot('/verify');
          this.navController.navigateRoot(`/verify?correo=${payload.correo}`);
        }
      },
      error: (err) => {
        console.error('Error en el registro:', err);
        const mensaje = err.error?.message || 'Ocurrió un error inesperado';
        this.alertsService.alertaSimple('Algo ha fallado', mensaje);
      },
    });
  }

/*  getErrorMessage(controlName: string): string {
    const control = this.formGroup.get(controlName);

    if (control?.hasError('required')) {
      return 'Este campo es obligatorio';
    }

    if (control?.hasError('maxlength')) {
      if (controlName === 'identificacion') return 'Máximo 10 dígitos';
      if (controlName === 'telefono') return 'Máximo 10 dígitos';
      if (controlName === 'nombre') return 'Máximo 30 caracteres';
      if (controlName === 'apellidos') return 'Máximo 30 caracteres';
      if (controlName === 'nickname') return 'Máximo 15 caracteres';
    }

    if (control?.hasError('pattern')) {
      if (controlName === 'identificacion') return 'Solo se permiten números';
      if (controlName === 'telefono') return 'Solo se permiten números';
    }

    return '';
  }*/

  getErrorMessage(controlName: string): string {
    const control = this.formGroup.get(controlName);

    if (!control) return '';

    // 👀 importante: si no está tocado ni sucio, no mostramos nada
    if (!(control.touched || control.dirty)) return '';

    if (control.hasError('required')) {
      return 'Este campo es obligatorio';
    }

    if (control.hasError('pattern')) {
      if (controlName === 'identificacion') return 'Solo se permiten números';
      if (controlName === 'telefono') return 'Solo se permiten números';
    }

    if (control.hasError('maxlength')) {
      if (controlName === 'identificacion') return 'Máximo 10 dígitos';
      if (controlName === 'telefono') return 'Máximo 10 dígitos';
      if (controlName === 'nombre') return 'Máximo 30 caracteres';
      if (controlName === 'apellidos') return 'Máximo 30 caracteres';
      if (controlName === 'nickname') return 'Máximo 15 caracteres';
    }

    return '';
  }

}
