import { Component, inject } from '@angular/core';
import { PokemonBasicData } from '../../components/pokemon-basic-data/pokemon-basic-data';
import { PokemonEvolutionLine } from '../../components/pokemon-evolution-line/pokemon-evolution-line';
import { PokemonAdvancedData } from '../../components/pokemon-advanced-data/pokemon-advanced-data';
import { PokemonService } from '../../services/pokemon.service';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-pokemon-details-page',
  imports: [PokemonBasicData, PokemonEvolutionLine, PokemonAdvancedData],
  templateUrl: './pokemon-details-page.html',
})
export class PokemonDetailsPage { 

  pokemonService = inject(PokemonService);
  activatedRoute = inject(ActivatedRoute);

  pokemonDetailsData = toSignal(
    this.activatedRoute.paramMap.pipe(
      switchMap(params => 
        this.pokemonService.getPokemonDetailsById(Number(params.get('id')))
      )
    )
  );
}