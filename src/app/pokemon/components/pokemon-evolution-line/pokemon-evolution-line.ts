import { Component, computed, input } from '@angular/core';
import { PokemonResponseDetails } from '../../interfaces/pokemon-response.interface';
import { PokemonSpeciesResponse } from '../../interfaces/pokemon-species-response.interface';
import { Chain, EvolutionChainResponse } from '../../interfaces/pokemon-evolution-chain-response.interface';
import { RouterLink } from "@angular/router";

interface EvolutionNode {
  name: string;
  id: number;
  minLevel: number | null;
  trigger: string | null;
  sprite: string;
}

@Component({
  selector: 'app-pokemon-evolution-line',
  imports: [RouterLink],
  templateUrl: './pokemon-evolution-line.html',
})
export class PokemonEvolutionLine {

  pokemon = input<{details: PokemonResponseDetails, species: PokemonSpeciesResponse, evolutionChain: EvolutionChainResponse}>();

  evolutionLine = computed(() => {
    const chain = this.pokemon()?.evolutionChain.chain;
    if(!chain) return [];
    return this.flattenChain(chain);
  })

  private flattenChain(chain: Chain): EvolutionNode[][] {
    const id = this.getIdFromUrl(chain.species.url);
    const current: EvolutionNode = {
      name: chain.species.name,
      id,
      minLevel: chain.evolution_details?.[0]?.min_level ?? null,
      trigger: chain.evolution_details?.[0]?.trigger?.name ?? null,
      sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
    };

    if (chain.evolves_to.length === 0) return [[current]];

    return chain.evolves_to.flatMap(next =>
      this.flattenChain(next).map(line => [current, ...line])
    );
  }

  private getIdFromUrl(url: string): number {
    const parts = url.split('/').filter(Boolean);
    return Number(parts[parts.length - 1]);
  }
 }
