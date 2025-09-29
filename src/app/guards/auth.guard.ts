import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';

export const authGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const storage = inject(Storage);

  await storage.create(); // inicializar Storage
  const token = await storage.get('token');

  if (token) {
    // Token existe → permitir acceso
    return true;
  } else {
    // No hay token → redirigir al login
    router.navigate(['/login']);
    return false;
  }
};
