import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private readonly storageKey = 'favoritePokemons';

  constructor() { }

  getFavorites(): number[] {
    const favorites = localStorage.getItem(this.storageKey);
    return favorites ? JSON.parse(favorites) : [];
  }

  private saveFavorites(favorites: number[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(favorites));
  }

  isFavorite(pokemonId: number): boolean {
    const favorites = this.getFavorites();
    return favorites.includes(pokemonId);
  }

  toggleFavorite(pokemonId: number): void {
    let favorites = this.getFavorites();
    const index = favorites.indexOf(pokemonId);

    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(pokemonId);
    }

    this.saveFavorites(favorites);
  }
}