import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PokedexComponent } from './pages/pokedex/pokedex.component';
import { PokemonDetailComponent } from './pages/pokemon-detail/pokemon-detail.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';

const routes: Routes = [ 
  {path: '', component: PokedexComponent},
  {path: 'pokemon/:id', component: PokemonDetailComponent},
  { path: 'favorites', component: FavoritesComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
