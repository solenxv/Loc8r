import { Pipe, PipeTransform } from '@angular/core';
import { Review } from './home-list/home-list.component';

@Pipe({
  name: 'mostRecentFirst'
})
export class MostRecentFirstPipe implements PipeTransform {

  private compare(a: Review, b: Review): number {
    const createdOnA = new Date(a.createdOn).getTime();
    const createdOnB = new Date(b.createdOn).getTime();
    return createdOnA > createdOnB ? -1 : 1;
  }

  transform(reviews: Review[]): Review[] {
    if (reviews && reviews.length > 0) {
      return reviews.sort(this.compare);
    }
    return [];
  }

}
