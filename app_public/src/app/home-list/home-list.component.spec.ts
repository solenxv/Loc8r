import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientModule } from '@angular/common/http';
import { HomeListComponent } from './home-list.component';
import { Loc8rDataService } from '../loc8r-data.service';

declare var describe: any;
declare var beforeEach: any;
declare var it: any;
declare var expect: any;

describe('HomeListComponent', () => {
  let component: HomeListComponent;
  let fixture: ComponentFixture<HomeListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HomeListComponent ],
      imports: [ HttpClientModule ],
      providers: [ Loc8rDataService ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});