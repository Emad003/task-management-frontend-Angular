import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { guestGuard } from './core/guards/guest-guard';

export const routes: Routes = [
    {
  path: 'login',
  canActivate:[guestGuard],
  loadComponent: () =>
    import('./feature/auth/login/login.component')
      .then(m => m.LoginComponent)
},
{
   path:'signup',
  canActivate:[guestGuard],
   loadComponent:()=> 
    import('./feature/auth/signup/signup-component/signup-component')
   .then(m=>m.SignupComponent)
},
{
  path :'dashboard',
   canActivate:[authGuard],
  loadComponent:()=>
    import('./feature/dashboard/dashboard/dashboard.component')
  .then(m=>m.DashboardComponent)

}
];
