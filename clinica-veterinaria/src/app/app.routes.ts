import { Routes } from '@angular/router';
import { ClinicaVeterinariaPage } from './pages/clinica-veterinaria-page/clinica-veterinaria-page';
import { NotFoundPage } from './pages/not-found-page/not-found-page';

export const routes: Routes = [
    {path: '', pathMatch:'full', component:ClinicaVeterinariaPage},
    {path:'**', component:NotFoundPage}
];
