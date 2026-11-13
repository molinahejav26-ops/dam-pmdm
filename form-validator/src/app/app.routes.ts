import { Routes } from '@angular/router';
import { RegisterFormPage } from './pages/register-form-page/register-form-page';
import { NotFoundPage } from './pages/not-found-page/not-found-page';

export const routes: Routes = [
    {path: '', pathMatch: 'full', component:RegisterFormPage},
    {path: '**', component:NotFoundPage}
];
