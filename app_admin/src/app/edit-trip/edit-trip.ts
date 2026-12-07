import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-edit-trip',
  styleUrl: './edit-trip.css',
  templateUrl: './edit-trip.html',
})
export class EditTrip implements OnInit {
  trip = signal<Trip>(new Trip());
  startDate = '';
  message = signal('');
  loading = signal(true);
  saving = signal(false);
  loaded = signal(false);

  constructor(
    private tripDataService: TripDataService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const tripCode = this.route.snapshot.paramMap.get('tripCode');

    if (!tripCode) {
      this.message.set('Trip code not found.');
      this.loading.set(false);
      return;
    }

    this.tripDataService.getTrip(tripCode).subscribe({
      next: (trip) => {
        this.startDate = new Date(trip.start)
          .toISOString().substring(0, 10);

        this.trip.set(trip);
        this.loaded.set(true);
        this.loading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Unable to retrieve trip.');
        this.loading.set(false);
      }
    });
  }

  onSubmit(): void {
    if (!this.loaded() || this.saving()) {
      return;
    }

    this.saving.set(true);
    this.message.set('');

    const updatedTrip = {
      ...this.trip(),
      start: new Date(this.startDate)
    };

    this.tripDataService.updateTrip(updatedTrip).subscribe({
      next: () => {
        this.router.navigate(['/list-trips']);
      },
      error: (error) => {
        console.error(error);
        this.message.set(
          error.error?.message || 'Unable to update trip.'
        );
        this.saving.set(false);
      }
    });
  }
}