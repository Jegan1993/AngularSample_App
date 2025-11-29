import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { Home } from './home/home';
import { AuthGuard } from './auth-guard';
import { GuestGuard } from './guest-guard';

import { CarListComponent } from './components/car-list/car-list';
import { CarAddComponent } from './components/car-add/car-add';
import { CarEditComponent } from './components/car-edit/car-edit';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent, canActivate: [GuestGuard] },
  { path: 'register', component: RegisterComponent, canActivate: [GuestGuard] },

  { path: 'home', component: Home, canActivate: [AuthGuard] },

  { path: 'cars', component: CarListComponent, canActivate: [AuthGuard] },
  { path: 'cars/add', component: CarAddComponent, canActivate: [AuthGuard] },
  { path: 'cars/edit/:id', component: CarEditComponent, canActivate: [AuthGuard] }, 
];
