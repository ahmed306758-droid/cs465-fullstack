import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';
import { AuthenticationService } from '../services/authentication';

@Component({
  imports: [RouterLink, TripCard],
  selector: 'app-trip-listing',
  styleUrl: './trip-listing.css',
  templateUrl: './trip-listing.html',
})
export class TripListing implements OnInit {
  trips = signal<Trip[]>([]);
  message = signal('Loading trips...');
  public auth = inject(AuthenticationService);

  constructor(private tripDataService: TripDataService) {}

  ngOnInit(): void {
    this.getTrips();
  }

  getTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: (trips) => {
        this.trips.set(trips);
        this.message.set(`There are ${trips.length} trips available.`);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Unable to retrieve trips.');
      }
    });
  }

  deleteTrip(tripCode: string): void {
    if (!this.auth.isLoggedIn()) {
      this.message.set('Please log in to delete trips.');
      return;
    }

    this.tripDataService.deleteTrip(tripCode).subscribe({
      next: () => {
        this.trips.update(trips =>
          trips.filter(trip => trip.code !== tripCode)
        );

        this.message.set(
          `There are ${this.trips().length} trips available.`
        );
      },
      error: (error) => {
        console.error(error);
        this.message.set('Unable to delete trip.');
      }
    });
  }
}
