import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, combineLatest, map, shareReplay } from 'rxjs';

import { PokemonService } from '../../core/services/pokemon';
import { FavoritesService } from '../../core/services/favorites';
import { HeaderComponent } from '../../shared/components/header/header';
import { PokemonCardComponent } from '../../shared/components/pokemon-card/pokemon-card';

@Component({
  selector: 'app-pokedex',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    PokemonCardComponent
  ],
  templateUrl: './pokedex.html',
  styleUrls: ['./pokedex.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokedexComponent {

  // Inyección moderna
  pokemonService = inject(PokemonService);
  favoritesService = inject(FavoritesService);

  // Estado interno reactivo
  private searchTerm$ = new BehaviorSubject<string>('');
  private activeTab$ = new BehaviorSubject<'todos' | 'favoritos'>('todos');

  // Pokémon cargados
  pokemons$ = this.pokemonService
    .getPokemonList(200)
    .pipe(shareReplay(1));

  // Favoritos como observable
  favorites$ = new BehaviorSubject<string[]>(this.favoritesService.getFavorites());

  constructor() {
    // Actualizar favoritos cuando se cambien
    this.favoritesService.onFavoritesChanged = (list) => {
      this.favorites$.next(list);
    };
  }

  // Filtrado combinado
  filtered$ = combineLatest([
    this.pokemons$,
    this.searchTerm$,
    this.activeTab$,
    this.favorites$
  ]).pipe(
    map(([pokemons, term, tab, favorites]) => {
      const q = term.toLowerCase().trim();
      let list = pokemons;

      // Filtro por búsqueda
      if (q) {
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            String(p.id) === q
        );
      }

      // Filtro por favoritos
      if (tab === 'favoritos') {
        list = list.filter((p) => favorites.includes(p.name));
      }

      return list;
    })
  );

  // Eventos del Header
  onSearch(term: string) {
    this.searchTerm$.next(term);
  }

  onFilterType() {
    console.log('Abrir filtro de tipos');
  }

  onTabChange(tab: 'todos' | 'favoritos') {
    this.activeTab$.next(tab);
  }

  onToggleFavorite(name: string) {
    this.favoritesService.toggleFavorite(name);

    this.favorites$.next(this.favoritesService.getFavorites());
  }
}