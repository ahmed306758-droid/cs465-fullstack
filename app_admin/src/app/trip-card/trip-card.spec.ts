import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, it, expect, beforeEach } from 'vitest';
import { TripCard } from './trip-card';
import { Trip } from '../models/trip';

describe('TripCard', () => {
  let component: TripCard;
  let fixture: ComponentFixture<TripCard>;

  const mockTrip: Trip = {
    _id: 'mock123',
    code: 'MOCK270101',
    name: 'Mock Paradise Reef',
    length: '5 nights / 6 days',
    start: new Date('2027-01-01'),
    resort: 'Paradise Resort, 5 stars',
    perPerson: '999.00',
    image: 'reef1.jpg',
    description: 'A mock trip for Angular testing.'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripCard],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(TripCard);
    component = fixture.componentInstance;
    component.trip = mockTrip;
    fixture.detectChanges();
  });

  it('should create the trip card', () => {
    expect(component).toBeTruthy();
  });

  it('should display the trip name', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Mock Paradise Reef');
  });

  it('should display the trip price', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('999.00');
  });

  it('should display the trip resort', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Paradise Resort');
  });

  it('should display the trip description', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('A mock trip for Angular testing.');
  });

  it('should display edit and delete buttons when authorized', () => {
    fixture.componentRef.setInput('canManage', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent)
      .toContain('Edit Trip');

    expect(fixture.nativeElement.textContent)
      .toContain('Delete Trip');
  });
  it('should hide administrative buttons when unauthorized', () => {
    fixture.componentRef.setInput('canManage', false);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .not.toContain('Edit Trip');

    expect(fixture.nativeElement.textContent)
      .not.toContain('Delete Trip');
  });
});