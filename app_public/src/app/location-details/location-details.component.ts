import { Component, Input } from '@angular/core';
import { Location } from '../home-list/home-list.component';

@Component({
  selector: 'app-location-details',
  templateUrl: './location-details.component.html',
  styleUrl: './location-details.component.css'
})
export class LocationDetailsComponent {

  @Input() location!: Location;

  // Google Maps static API key: not set (use your own key to show the map image)
  public googleAPIKey: string = '';

}
