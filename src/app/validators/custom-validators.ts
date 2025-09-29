import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from "@angular/forms";
import { RegisterService } from "../services/register.service";
import { of, catchError, map } from 'rxjs';

export function passwordValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value || '';
    if (!value) return null;

    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-]/.test(value);
    const hasMinLength = value.length >= 8;

    return hasUpperCase && hasLowerCase && hasSpecial && hasMinLength
      ? null
      : { passwordStrength: true };
  };
}

export function matchPasswords(passwordKey: string, confirmPasswordKey: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const password = group.get(passwordKey)?.value;
    const confirm = group.get(confirmPasswordKey)?.value;

    if (password && confirm && password !== confirm) {
      group.get(confirmPasswordKey)?.setErrors({ passwordsMismatch: true });
      return { passwordsMismatch: true };
    } else {
      // 🔑 muy importante limpiar el error cuando coinciden
      const errors = group.get(confirmPasswordKey)?.errors;
      if (errors) {
        delete errors['passwordsMismatch'];
        if (Object.keys(errors).length === 0) {
          group.get(confirmPasswordKey)?.setErrors(null);
        }
      }
    }

    return null;
  };
}

export function emailExistsValidator(registerService: RegisterService): AsyncValidatorFn {
  return (control: AbstractControl) => {
    if (!control.value) {
      return of(null); // si está vacío no validamos
    }
    return registerService.checkEmailExists(control.value).pipe(
      map(resp => (resp.data === true ? { emailExists: true } : null)), // 👈 usamos data
      catchError(() => of(null)) // si hay error de red, no bloquear
    );
  };
}