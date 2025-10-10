import { Component, OnInit } from '@angular/core';

import { PokemonService } from '../../services/pokemon.service';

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
  errorMessage: string = '';

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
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
        this.pokemonData = data;
        

        const sprites = data.sprites; //como alguns gifs só existem na primeira geração uso a proxima caso nn exista
        this.pokemonImage = 
          sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default ||
          sprites.other?.['official-artwork']?.front_default || 
          sprites.front_default;
      },
      error: () => {
        this.pokemonName = 'Not found :c';
        this.pokemonNumber = '';
        this.pokemonImage = '';
        this.pokemonData = null;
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

}