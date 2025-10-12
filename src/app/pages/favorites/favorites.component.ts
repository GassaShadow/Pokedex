import { Component, OnInit } from '@angular/core';

import { forkJoin, Observable } from 'rxjs';
import { FavoritesService } from '../../services/favorites.service';
import { PokemonService } from '../../services/pokemon.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent implements OnInit {

  favoritePokemons: any[] = [];
  isLoading = true;

  constructor(
    private favoritesService: FavoritesService,
    private pokemonService: PokemonService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    const favoriteIds = this.favoritesService.getFavorites();

    if (favoriteIds.length === 0) {
      this.isLoading = false;
      return;
    }

    const pokemonRequests: Observable<any>[] = favoriteIds.map(id => 
      this.pokemonService.getPokemon(id)
    );

    forkJoin(pokemonRequests).subscribe(pokemons => {
      this.favoritePokemons = pokemons;
      this.isLoading = false;
    });
  }

  removeFavorite(pokemonId: number): void {
    this.favoritesService.toggleFavorite(pokemonId);
    this.favoritePokemons = this.favoritePokemons.filter(pokemon => pokemon.id !== pokemonId);
  }

  viewDetails(pokemonId: number): void {
    this.router.navigate(['/pokemon', pokemonId]);
  }

}