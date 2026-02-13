import { Component, input } from '@angular/core';
import { PokemonResponseDetails } from '../../interfaces/pokemon-response.interface';
import { TitleCasePipe } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-pokemon-card',
  imports: [TitleCasePipe, RouterLink],
  templateUrl: './pokemon-card.html',
})
export class PokemonCard { 

  pokemonResponse = input<PokemonResponseDetails>();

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

  getTypeClass(type: string): string{
    return this.typeClassMap[type] ?? 'bg-gray-300 text-black'
  }

}
