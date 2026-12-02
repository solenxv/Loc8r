import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Location } from './home-list/home-list.component';
import { firstValueFrom, Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Loc8rDataService {

  constructor(private http: HttpClient) { }

  private apiBaseUrl = environment.apiBaseUrl;

  public getLocations(lat: number, lng: number): Promise<Location[]> {
    const maxDistance: number = 2000;
    const url: string = `${this.apiBaseUrl}/locations?lng=${lng}&lat=${lat}&maxDistance=${maxDistance}`;

    return firstValueFrom(this.http.get<Location[]>(url))
      .catch(this.handleError);
  }

  public getLocationById(locationId: string): Observable<Location> {
    const url: string = `${this.apiBaseUrl}/locations/${locationId}`;
    return this.http.get<Location>(url);
  }

  private handleError(error: any): Promise<any> {
    console.error('Something has gone wrong', error);
    return Promise.reject(error.message || error);
  }
}