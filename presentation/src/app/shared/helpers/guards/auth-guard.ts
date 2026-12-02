import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

export const authGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    authService.loggout();
    return false;
  }

  const allowedRoles = route.data?.['roles'] as number[] | undefined;
  if (allowedRoles && allowedRoles.length > 0) {
    const userRole = authService.userActual.rol_id;
    if (!allowedRoles.includes(userRole)) {
      router.navigate(['/403']);
      return false;
    }
  }

  return true;
};
