import { Injectable } from '@angular/core';
import { environment } from '../../environments/environments';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of } from 'rxjs';
import { Weather } from '../models/weather';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiKey = environment.apiKey;
  private baseUrl = 'https://api.openweathermap.org/data/2.5';

  constructor(private http: HttpClient) {}

  // Get current weather
  getCurrentWeather(city: string): Observable<Weather | null> {
    return this.http
      .get<Weather>(
        `${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}&units=imperial`
      )
      .pipe(catchError(() => of(null)));
  }

  // Get 5-day forecast
  getForecast(city: string): Observable<any | null> {
    return this.http
      .get(
        `${this.baseUrl}/forecast?q=${city}&appid=${this.apiKey}&units=imperial`
      )
      .pipe(catchError(() => of(null)));
  }
}