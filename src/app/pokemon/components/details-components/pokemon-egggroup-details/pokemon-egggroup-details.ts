import { Component, computed, input } from '@angular/core';
import { PokemonResponseDetails } from '../../../interfaces/pokemon-response.interface';
import { PokemonSpeciesResponse } from '../../../interfaces/pokemon-species-response.interface';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-pokemon-egggroup-details',
  imports: [TitleCasePipe],
  templateUrl: './pokemon-egggroup-details.html',
})
export class PokemonEgggroupDetails {
  pokemon = input<{
    details: PokemonResponseDetails;
    species: PokemonSpeciesResponse;
  }>();

  eggGroups = computed(
    () => this.pokemon()?.species?.egg_groups?.map((g: any) => g.name) ?? [],
  );
  captureRate = computed(() => this.pokemon()?.species.capture_rate);
  pasosEclosion = computed(
    () => (this.pokemon()!.species!.hatch_counter + 1) * 255,
  );
  ratioHembra = computed(() => {
    const rate = this.pokemon()?.species.gender_rate;
    if (rate === -1) return null;
    return (rate! / 8) * 100;
  });
  ratioMacho = computed(() => {
    const rate = this.pokemon()?.species.gender_rate;
    if (rate === -1) return null;
    return 100 - (rate! / 8) * 100;
  });
}
