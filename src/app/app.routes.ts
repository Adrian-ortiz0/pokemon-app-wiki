import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'pokemon/pokedex',
        pathMatch: 'full'
    },
    {
        path: '',
        loadChildren: () => import('./pokemon/pokemon.routes')
    },
    {
        path: '**',
        redirectTo: 'pokemon/pokedex'
    }
];
