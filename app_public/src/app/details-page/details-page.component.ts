import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { Loc8rDataService } from '../loc8r-data.service';
import { Location } from '../location';

@Component({
  selector: 'app-details-page',
  templateUrl: './details-page.component.html',
  styleUrls: ['./details-page.component.css']
})
export class DetailsPageComponent implements OnInit {

  constructor(
    private loc8rDataService: Loc8rDataService,
    private route: ActivatedRoute
  ) { }

  newLocation!: Location;

  public pageContent = {
    header: {
      title: '',
      strapline: ''
    },
    sidebar: ''
  };

  ngOnInit(): void {
    this.route.paramMap
      .pipe(switchMap((params: ParamMap) => {
        const id: string = params.get('locationId') as string;
        return this.loc8rDataService.getLocationById(id);
      }))
      .subscribe((newLocation: Location) => {
        this.newLocation = newLocation;
        this.pageContent.header.title = newLocation.name;
        this.pageContent.sidebar = `If you've been and you like it - or if you don't - please leave a review to help other people just like you.`;
      });
  }
}