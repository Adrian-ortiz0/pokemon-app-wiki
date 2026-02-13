import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PokemonNavbar } from "../../components/pokemon-navbar/pokemon-navbar";

@Component({
  selector: 'app-pokemon-layout',
  imports: [RouterOutlet, PokemonNavbar],
  templateUrl: './pokemon-layout.html',
})
export class PokemonLayout { }
