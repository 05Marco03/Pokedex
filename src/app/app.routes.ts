import { Routes } from '@angular/router';


export const appRoutes: Routes = [
{ path: '', redirectTo: 'pokedex', pathMatch: 'full' },
{
path: 'pokedex',
loadComponent: () => import('./pages/pokedex/pokedex').then(m => m.PokedexComponent)
}
];