import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private storageKey = 'favoritePokemon';
  private favorites: string[] = [];

  constructor() {
    this.loadFavorites();
  }

  private loadFavorites() {
    if (typeof window === 'undefined') {
      // Evita errores durante SSR/vite pre-render
      this.favorites = [];
      return;
    }

    const data = localStorage.getItem(this.storageKey);
    this.favorites = data ? JSON.parse(data) : [];
  }

  private saveFavorites() {
    if (typeof window === 'undefined') return;
    localStorage.setItem(this.storageKey, JSON.stringify(this.favorites));
  }

  getFavorites() {
    return [...this.favorites];
  }

  onFavoritesChanged?: (list: string[]) => void;

  toggleFavorite(pokemonName: string) {
    if (this.favorites.includes(pokemonName)) {
      this.favorites = this.favorites.filter(f => f !== pokemonName);
    } else {
      this.favorites.push(pokemonName);
    }

    this.saveFavorites();

    if (this.onFavoritesChanged) {
      this.onFavoritesChanged([...this.favorites]);
    }
  }
}
