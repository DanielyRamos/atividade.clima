import { Routes } from '@angular/router';

export const climaroutes: Routes = [
    {
    path: '', 
    loadComponent: () => import('./clima.component').then(m => m.ClimaComponent)
    }
];