import { Routes } from '@angular/router';
import { PokemonLayout } from './layouts/pokemon-layout/pokemon-layout';
import { HomePage } from './pages/home-page/home-page';
import { GamesPage } from './pages/games-page/games-page';
import { RegionsPage } from './pages/regions-page/regions-page';
import { PokemonDetailsPage } from './pages/pokemon-details-page/pokemon-details-page';
import { PokemonItemsPage } from './pages/pokemon-items-page/pokemon-items-page';

export const pokemonRoutes: Routes = [
    {
        path: 'pokemon',
        component: PokemonLayout,
        children: [
            {
                path: 'pokedex',
                component: HomePage
            },
            {
                path: 'games',
                component: GamesPage
            },
            {
                path: 'regions',
                component: RegionsPage
            },
            {
                path: 'pokedex/:id',
                component: PokemonDetailsPage
            },
            {
                path: 'items',
                component: PokemonItemsPage
            }
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];

export default pokemonRoutes;
