import { Component, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service'; 
import { Router } from '@angular/router';
import { PokedexStateService } from 'src/app/services/pokedex-state.service';

@Component({
  selector: 'app-pokemon-detail',
  templateUrl: './pokemon-detail.component.html',
  styleUrls: ['./pokemon-detail.component.scss']
})
export class PokemonDetailComponent implements OnInit {

  pokemon: any;
  pokemonImage: string = ''; 
  startingMoves: any[] = [];
  levelUpMoves: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private pokemonService: PokemonService,
    private router: Router,
    private pokedexStateService: PokedexStateService
  ) {}

  ngOnInit(): void {
    const pokemonId = this.route.snapshot.paramMap.get('id');

    if (pokemonId) {
      this.pokemonService.getPokemon(pokemonId).subscribe(data => {
        this.pokemon = data;
        const sprites = data.sprites;
        this.pokemonImage = 
          sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default ||
          sprites.other?.['official-artwork']?.front_default || 
          sprites.front_default;
        this.processMoves(data.moves);
        this.pokedexStateService.setLastViewedId(Number(pokemonId));
      });
    }
  }

   private processMoves(moves: any[]): void {
    const allLevelUpMoves = new Map<string, number>();

    moves.forEach(moveData => {
      moveData.version_group_details.forEach((detail: any) => {
        if (detail.move_learn_method.name === 'level-up' && detail.level_learned_at > 0) {
          const moveName = moveData.move.name;
          const currentLevel = allLevelUpMoves.get(moveName);
          if (!currentLevel || detail.level_learned_at < currentLevel) {
            allLevelUpMoves.set(moveName, detail.level_learned_at);
          }
        } else if (detail.move_learn_method.name === 'level-up' && detail.level_learned_at === 0) {
           if(!this.startingMoves.find(m => m.name === moveData.move.name)) {
              this.startingMoves.push({ name: moveData.move.name });
           }
        }
      });
    });

    this.levelUpMoves = Array.from(allLevelUpMoves.entries())
      .map(([name, level]) => ({ name, level }))
      .sort((a, b) => a.level - b.level);
  }

  ReturnToPokedex(): void
  {
    this.router.navigate(['/']);
  }
}