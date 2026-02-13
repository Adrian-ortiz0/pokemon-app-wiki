import { Component, signal } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-pokemon-navbar',
  imports: [RouterLink],
  templateUrl: './pokemon-navbar.html',
})
export class PokemonNavbar {

  searchOpen = signal(false);

  toggleSearch(){
    this.searchOpen.update(v => !v)
  }
  closeSearch(){
    this.searchOpen.set(false);
  }

 }
