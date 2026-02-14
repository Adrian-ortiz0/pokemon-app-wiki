import { Component, computed, input } from '@angular/core';
import { PokemonResponseDetails } from '../../../interfaces/pokemon-response.interface';
import { TitleCasePipe } from '@angular/common';
import { PokemonSpeciesResponse } from '../../../interfaces/pokemon-species-response.interface';

@Component({
  selector: 'app-pokemon-details-card',
  imports: [TitleCasePipe],
  templateUrl: './pokemon-details-card.html',
})
export class PokemonDetailsCard {

  private typeClassMap: Record<string, string> = {
    normal: 'bg-gray-400 text-white',
    fire: 'bg-red-500 text-white',
    water: 'bg-blue-500 text-white',
    electric: 'bg-yellow-400 text-black',
    grass: 'bg-green-500 text-white',
    ice: 'bg-cyan-300 text-black',
    fighting: 'bg-orange-700 text-white',
    poison: 'bg-purple-600 text-white',
    ground: 'bg-yellow-700 text-white',
    flying: 'bg-indigo-400 text-white',
    psychic: 'bg-pink-500 text-white',
    bug: 'bg-lime-600 text-white',
    rock: 'bg-stone-600 text-white',
    ghost: 'bg-violet-700 text-white',
    dragon: 'bg-indigo-700 text-white',
    dark: 'bg-gray-800 text-white',
    steel: 'bg-slate-500 text-white',
    fairy: 'bg-pink-300 text-black'
  };
  
  pokemon = input<{details: PokemonResponseDetails; species: PokemonSpeciesResponse;}>();
  description = computed(() => {
    const entries = this.pokemon()?.species.flavor_text_entries;
    return (
      entries?.find((e: any) => e.language.name === 'es')?.flavor_text ??
      entries?.find((e: any) => e.language.name === 'en')?.flavor_text ??
      'Sin descripción'
    );
  });
    getTypeClass(type: string): string{
    return this.typeClassMap[type] ?? 'bg-gray-300 text-black'
  }
}
