import { EvolutionChainResponse } from "./pokemon-evolution-chain-response.interface";
import { PokemonResponseDetails } from "./pokemon-response.interface";
import { PokemonSpeciesResponse } from "./pokemon-species-response.interface";

export interface PokemonData {
  details: PokemonResponseDetails;
  species: PokemonSpeciesResponse;
  evolutionChain: EvolutionChainResponse;
}