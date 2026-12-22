import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../service/auth/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router=inject(Router)
  const authService=inject(AuthService)
  const token=authService.getToken()
  if(authService.isAuthenticated())
  return true;
  return router.createUrlTree(['/login'])
};
