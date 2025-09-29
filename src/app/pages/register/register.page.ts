import { Component, Inject, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowForwardOutline, eyeOutline, keyOutline, mailOpenOutline, personAddOutline } from 'ionicons/icons';
import { RegistroPersona } from 'src/app/model/registroPersona';
import { RegisterService } from 'src/app/services/register.service';
import { AlertsService } from 'src/app/services/alerts.service';
import { NavController } from '@ionic/angular';
import { RegisterStoreService } from 'src/app/services/register-store.service';
import { emailExistsValidator, matchPasswords, passwordValidator } from 'src/app/validators/custom-validators';
import { HeaderPageComponent } from 'src/app/components/header-page/header-page.component';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class RegisterPage {

  private navController = inject(NavController);
  private fb = inject(FormBuilder);
  private store = inject(RegisterStoreService);
  private registerService = inject(RegisterService);

  formGroup: FormGroup;
  showPassword = false;
  showConfirmPassword = false;

  constructor() {
    addIcons({
      'mail-open-outline': mailOpenOutline,
      'person-add-outline': personAddOutline,
      'key-outline': keyOutline,
      'arrow-forward-outline': arrowForwardOutline,
      'eye-outline': eyeOutline
    });

    this.formGroup = this.fb.group(
      {
        correo: ['', [Validators.required, Validators.email, Validators.pattern('^[_A-Za-z0-9-\\+]+(\\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\\.[A-Za-z0-9]+)*(\\.[A-Za-z]{2,})$')], [emailExistsValidator(this.registerService)]],
        clave: ['', [Validators.required, passwordValidator()]],
        confirmClave: ['', Validators.required],
      },
      { validators: matchPasswords('clave', 'confirmClave') }
    );
  }

  nextPage() {
    this.store.setPartialData({
      correo: this.formGroup.value.correo,
      clave: this.formGroup.value.clave,
    });

    this.navController.navigateForward('/register-step2');
  }

  getErrorMessage(controlName: string): string {
    const control = this.formGroup.get(controlName);

    if (control?.hasError('required')) {
      return 'Este campo es obligatorio';
    }
    if (control?.hasError('email')) {
      return 'Formato de correo no válido';
    }
    if (control?.hasError('emailExists')) {
      return 'El correo ya está registrado';
    }
    if (control?.hasError('passwordStrength')) {
      return 'La contraseña debe tener 8 caracteres, mayúsculas, minúsculas y un símbolo';
    }
    if (controlName === 'confirmClave' && this.formGroup.hasError('passwordsMismatch')) {
      return 'Las contraseñas no coinciden';
    }

    return '';
  }

  get hasUpperCase(): boolean {
    const value = this.formGroup.get('clave')?.value || '';
    return /[A-Z]/.test(value);
  }

  get hasLowerCase(): boolean {
    const value = this.formGroup.get('clave')?.value || '';
    return /[a-z]/.test(value);
  }

  get hasSpecialChar(): boolean {
    const value = this.formGroup.get('clave')?.value || '';
    return /[!@#$%^&*(),.?":{}|<>]/.test(value);
  }

  get hasMinLength(): boolean {
    const value = this.formGroup.get('clave')?.value || '';
    return value.length >= 8;
  }

  // register() {
  //   console.log('Email', this.formGroup.value['email'])
  //   console.log('Nombre', this.formGroup.value['nombres'] + " " + this.formGroup.value['apellidos'])
  //   console.log('Apellido', this.formGroup.value['apellidos'])
  //   console.log('Password', this.formGroup.value['password'])
  //   console.log('Acepto', this.formGroup.value['agree'])

  //   if (this.formGroup.value['password'] != this.formGroup.value['passwordConfirm']) {

  //     this.alertsService.alertaSimple('Contraseñas no coinciden', 'Verificar que ambas contraseñas sean iguales')

  //   } else {

  //     if (this.formGroup.value['agree']) {

  //       const usuarioForm: RegistroPersona = {
  //         nombre: this.formGroup.value['nombres'] + " " + this.formGroup.value['apellidos'],
  //         correo: this.formGroup.value['email'],
  //         clave: this.formGroup.value['password']
  //       }

  //       this.registerService.postRegistrarUsuario(usuarioForm).subscribe({
  //         next: (resp) => {
  //           if (resp.ok) {
  //             this.alertsService.alertaSimple('Registrado', resp.body['message']);
  //             this.navController.navigateRoot('/verify');
  //           }
  //         },
  //         error: (err) => {
  //           console.error('Error en el registro:', err);

  //           // 👉 Aquí accedes a tu JSON de error que manda el backend
  //           const mensaje = err.error?.message || 'Ocurrió un error inesperado';
  //           this.alertsService.alertaSimple('Algo ha fallado', mensaje);
  //         }
  //       });

  //     } else {

  //       this.alertsService.alertaSimple('Campo Requerido', 'Para continuar es necesario leer y aceptar los términos y condiciones');

  //     }
  //   }
  // }

}
