import { Routes } from '@angular/router';
import { UsersComponent } from './users/users';
import { CreateUserComponent } from './create-user/create-user';

export const routes: Routes = [
  { path: '', redirectTo: '/manage-users', pathMatch: 'full' },
  { path: 'create-user', component: CreateUserComponent },
  { path: 'manage-users', component: UsersComponent },
  { path: '**', redirectTo: '/manage-users' }
];
