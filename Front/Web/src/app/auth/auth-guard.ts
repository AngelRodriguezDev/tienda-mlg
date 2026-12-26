import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth-service';

export const authGuard: CanActivateFn = (_ruta, estado) => {
  if (inject(AuthService).cliente()) return true;

  return inject(Router).createUrlTree(['/login'], { queryParams: { volver: estado.url } });
};
