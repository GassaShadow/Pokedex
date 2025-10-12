import { Component, OnInit } from '@angular/core';

import { PokemonService } from '../../services/pokemon.service';
import { Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { PokedexStateService } from 'src/app/services/pokedex-state.service';

@Component({
  selector: 'app-pokedex',
  templateUrl: './pokedex.component.html',
  styleUrls: ['./pokedex.component.scss']
})
export class PokedexComponent implements OnInit {

  pokemonName: string = 'Loading...';
  pokemonNumber: string = '';
  pokemonImage: string = '';
  currentPokemonId: number = 1;
  pokemonData: any; 
  isFavorite: boolean = false;
  errorMessage: string = '';

  constructor(
    private pokemonService: PokemonService, 
    private router: Router,
    private favoritesService: FavoritesService,
    private pokedexStateService: PokedexStateService
  ) {}

  ngOnInit(): void {
    this.currentPokemonId = this.pokedexStateService.getLastViewedId();
    this.renderPokemon(this.currentPokemonId);
  }

  
  renderPokemon(pokemon: string | number): void {
    this.pokemonName = 'Loading...';
    this.pokemonNumber = '';
    this.pokemonImage = ''; 
    this.pokemonData = null;
    
    this.errorMessage = '';

    this.pokemonService.getPokemon(pokemon).subscribe({
      next: (data) => {
        this.pokemonName = data.name;
        this.pokemonNumber = data.id;
        this.currentPokemonId = data.id;
        this.pokedexStateService.setLastViewedId(this.currentPokemonId);
        this.pokemonData = data;
        

        const sprites = data.sprites; //como alguns gifs só existem na primeira geração uso a proxima caso nn exista
        this.pokemonImage = 
          sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default ||
          sprites.other?.['official-artwork']?.front_default || 
          sprites.front_default;
          
        this.isFavorite = this.favoritesService.isFavorite(this.currentPokemonId);
      },
      error: () => {
        this.pokemonName = 'Not found :c';
        this.pokemonNumber = '';
        this.pokemonImage = '';
        this.pokemonData = null;
        this.isFavorite = false;
        this.errorMessage = 'Pokémon não encontrado!';
      }
    });
  }

  onSearch(searchTerm: string): void {
    if (searchTerm) {
      this.renderPokemon(searchTerm.toLowerCase());
    }
  }

  previousPokemon(): void {
    if (this.currentPokemonId > 1) {
      this.currentPokemonId--;
      this.renderPokemon(this.currentPokemonId);
    }
  }

  nextPokemon(): void {
    this.currentPokemonId++;
    this.renderPokemon(this.currentPokemonId);
  }

  detailsPokemon(): void {
    if (this.currentPokemonId) {
      this.router.navigate(['/pokemon', this.currentPokemonId]);
    }
  }
  toggleFavorite(): void {
    if (this.pokemonData) {
      this.favoritesService.toggleFavorite(this.currentPokemonId);
      this.isFavorite = !this.isFavorite;
    }
  }
  favoritesPokemon(): void {
    this.router.navigate(['/favorites']);
  }

}