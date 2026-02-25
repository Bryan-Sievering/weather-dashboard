import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { WeatherService } from '../services/weather.service';
import { CommonModule } from '@angular/common';
import { Observable, tap } from 'rxjs';
import { Weather } from '../models/weather';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  fb = inject(FormBuilder);
  weatherService = inject(WeatherService);

  cityForm = this.fb.group({ city: [''] });

  // ✅ Properly typed observables
  weather$?: Observable<Weather | null>;
  forecast$?: Observable<any | null>;

  loading = false;
  error = '';

  favorites: string[] = JSON.parse(localStorage.getItem('favorites') || '[]');

  search(cityFromButton?: string) {
    const city = cityFromButton || this.cityForm.value.city;
    if (!city) return;

    this.loading = true;
    this.error = '';

    // Assign observables
    this.weather$ = this.weatherService
      .getCurrentWeather(city)
      .pipe(
        tap((data) => {
          this.loading = false;
          if (!data) {
            this.error = 'City not found';
          }
        })
      );

    this.forecast$ = this.weatherService.getForecast(city);

    this.cityForm.setValue({ city });
  }

  addFavorite(city: string) {
    if (!this.favorites.includes(city)) {
      this.favorites.push(city);
      localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }
  }

  removeFavorite(city: string) {
    this.favorites = this.favorites.filter(c => c !== city);
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  }
}