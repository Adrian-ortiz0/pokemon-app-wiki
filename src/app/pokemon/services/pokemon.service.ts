import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { count, forkJoin, map, Observable, of, switchMap, tap } from 'rxjs';
import {
  PokemonListResponse,
  PokemonResponseDetails,
} from '../interfaces/pokemon-response.interface';
import { PokemonSpeciesResponse } from '../interfaces/pokemon-species-response.interface';
import { EvolutionChainResponse } from '../interfaces/pokemon-evolution-chain-response.interface';

interface Options {
  limit?: number;
  offset?: number;
}

@Injectable({ providedIn: 'root' })
export class PokemonService {
  baseUrl = environment.BASE_URL;
  private http = inject(HttpClient);

  getAllPokemon(options: Options): Observable<PokemonListResponse> {
    const { limit = 12, offset = 0 } = options;

    return this.http.get<PokemonListResponse>(`${this.baseUrl}/pokemon`, {
      params: {
        limit: limit,
        offset: offset,
      },
    });
  }

  getPokemonWithDetails(options: Options) {
    return this.getAllPokemon(options).pipe(
      switchMap((response) =>
        forkJoin(
          response.results.map((pokemon) =>
            this.http.get<PokemonResponseDetails>(pokemon.url),
          ),
        ).pipe(
          map((details) => ({
            count: response.count,
            results: details
          }))
        )
      ),
      tap(data => console.log('Detalles completos:', data))
    );
  }
  getPokemonDetailsById(id: number): Observable<{details: PokemonResponseDetails, species: PokemonSpeciesResponse, evolutionChain: EvolutionChainResponse}> {
  return this.http.get<PokemonResponseDetails>(`${this.baseUrl}/pokemon/${id}`)
    .pipe(
      switchMap((response) =>
        forkJoin({
          details: of(response),
          species: this.http.get<PokemonSpeciesResponse>(response.species.url)
        })
      ),
      switchMap(({ details, species }) =>
        forkJoin({
          details: of(details),
          species: of(species),
          evolutionChain: this.http.get<EvolutionChainResponse>(species.evolution_chain.url)
        })
      ),
      tap(data => console.log(data))
    );
}
}
