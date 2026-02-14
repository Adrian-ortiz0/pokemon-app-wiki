import { Component, input } from '@angular/core';
import { PokemonDetailsCard } from '../details-components/pokemon-details-card/pokemon-details-card';
import { PokemonResponseDetails } from '../../interfaces/pokemon-response.interface';
import { PokemonSpeciesResponse } from '../../interfaces/pokemon-species-response.interface';
import { PokemonEgggroupDetails } from "../details-components/pokemon-egggroup-details/pokemon-egggroup-details";
import { EvolutionChainResponse } from '../../interfaces/pokemon-evolution-chain-response.interface';

@Component({
  selector: 'app-pokemon-basic-data',
  imports: [PokemonDetailsCard, PokemonEgggroupDetails],
  templateUrl: './pokemon-basic-data.html',
})
export class PokemonBasicData {
    pokemon = input<{details: PokemonResponseDetails, species: PokemonSpeciesResponse, evolutionChain: EvolutionChainResponse}>();
 }
