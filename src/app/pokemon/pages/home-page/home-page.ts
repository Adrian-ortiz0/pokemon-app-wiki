import { Component, computed, inject, signal } from '@angular/core';
import { PokemonCard } from "../../components/pokemon-card/pokemon-card";
import { PokemonService } from '../../services/pokemon.service';
import {toObservable, toSignal} from '@angular/core/rxjs-interop';
import { PokemonPagination } from "../../components/pokemon-pagination/pokemon-pagination";
import { switchMap } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [PokemonCard, PokemonPagination],
  templateUrl: './home-page.html',
})
export class HomePage { 

  private pokemonService = inject(PokemonService);

  currentPage = signal(1);
  limit = 12;

  pokemon = toSignal(
    toObservable(this.currentPage).pipe(
      switchMap(page =>
        this.pokemonService.getPokemonWithDetails({
          limit: this.limit,
          offset: (page - 1) * this.limit
        })
      )
    )
  );

  totalPages = computed(() =>
    Math.ceil((this.pokemon()?.count ?? 0) / this.limit)
  );
}
