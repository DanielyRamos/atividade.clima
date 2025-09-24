import { Routes } from '@angular/router';

export const Routes: Routes = [
    {
        path: 'clima', 
        loadChildren: () => import('./pages/clima/clima.routes').then(m => m.climaroutes)
    },
];
