import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Pokemon } from '../../../core/models/pokemon.model';
import { NgFor } from '@angular/common';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [NgFor, DecimalPipe],
  templateUrl: './pokemon-card.html',
  styleUrls: ['./pokemon-card.scss']
})
export class PokemonCardComponent {
  @Input() pokemon!: Pokemon;
  @Input() isFavorite = false;

  @Output() toggle = new EventEmitter<string>();

  toggleFavorite(e: Event) {
    e.stopPropagation();
    this.toggle.emit(this.pokemon.name);
  }
}
