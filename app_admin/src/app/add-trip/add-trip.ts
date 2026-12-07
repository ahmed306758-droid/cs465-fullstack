import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-add-trip',
  styleUrl: './add-trip.css',
  templateUrl: './add-trip.html',
})
export class AddTrip {
  trip = new Trip();
  startDate = '';
  message = signal('');
  saving = signal(false);

  constructor(
    private tripDataService: TripDataService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.saving.set(true);
    this.message.set('');

    this.trip.start = new Date(this.startDate);

    this.tripDataService.addTrip(this.trip).subscribe({
      next: () => {
        this.router.navigate(['/list-trips']);
      },
      error: (error) => {
        console.error(error);
        this.message.set(
          error.error?.message || 'Unable to add trip.'
        );
        this.saving.set(false);
      }
    });
  }
}