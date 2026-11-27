import { Routes } from '@angular/router';
import { RegisterForm } from './pages/register-form/register-form';
import { NotFoundPage } from './pages/not-found-page/not-found-page';

export const routes: Routes = [
    {path: '', pathMatch: 'full', component:RegisterForm},
    {path: '**', component:NotFoundPage}
];
