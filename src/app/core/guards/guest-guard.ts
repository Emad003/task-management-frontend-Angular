import { CanActivateFn } from '@angular/router';
import { AuthService } from '../service/auth/auth.service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const guestGuard: CanActivateFn = (route, state) => {
  const router=inject(Router)
  const authService=inject(AuthService)
  if(authService.isAuthenticated())
   return  router.createUrlTree(['/dashboard'])
  return true;
};
