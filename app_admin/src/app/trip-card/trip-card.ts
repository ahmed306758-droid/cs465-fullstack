import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';

@Component({
  imports: [RouterLink],
  selector: 'app-trip-card',
  styleUrl: './trip-card.css',
  templateUrl: './trip-card.html',
})
export class TripCard {
  @Input() trip!: Trip;
  @Input() canManage = false;
  @Output() deleteRequested = new EventEmitter<string>();

  deleteTrip(): void {
    if (!this.canManage) {
      return;
    }

    if (confirm(`Delete ${this.trip.name}?`)) {
      this.deleteRequested.emit(this.trip.code);
    }
  }
}
