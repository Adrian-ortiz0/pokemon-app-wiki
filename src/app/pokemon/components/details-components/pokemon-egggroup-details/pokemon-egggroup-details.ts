import { Component, input } from '@angular/core';
import { PokemonResponseDetails } from '../../../interfaces/pokemon-response.interface';
import { PokemonSpeciesResponse } from '../../../interfaces/pokemon-species-response.interface';

@Component({
  selector: 'app-pokemon-egggroup-details',
  imports: [],
  templateUrl: './pokemon-egggroup-details.html',
})
export class PokemonEgggroupDetails {
  pokemon = input<{details: PokemonResponseDetails; species: PokemonSpeciesResponse;}>();
 }
