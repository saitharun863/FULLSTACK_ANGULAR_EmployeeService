// import { Routes } from '@angular/router';
// import { SignInComponent } from './sign-in/sign-in.component';
// import { SignUpComponent } from './sign-up/sign-up.component';
// import { DashboardComponent } from './dashboard/dashboard.component';

// export const routes: Routes = [
//     {path:'CreateAccount',component:SignUpComponent},
//     {path:'Login',component:SignInComponent},
//     {path:'Home',component:DashboardComponent}
// ];


import { Routes } from '@angular/router';
import { SignInComponent } from './sign-in/sign-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'Login' },
  { path: 'CreateAccount', component: SignUpComponent },
  { path: 'Login', component: SignInComponent },
  { path: 'Home', component: DashboardComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'Login' }
];