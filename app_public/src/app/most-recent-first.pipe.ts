import { Pipe, PipeTransform } from '@angular/core';
import { Review } from './location';

@Pipe({
  name: 'mostRecentFirst'
})
export class MostRecentFirstPipe implements PipeTransform {

  private compare(a: Review, b: Review): number {
    const createdOnA = a.createdOn ? new Date(a.createdOn).getTime() : Number.MAX_SAFE_INTEGER;
    const createdOnB = b.createdOn ? new Date(b.createdOn).getTime() : Number.MAX_SAFE_INTEGER;
    if (createdOnA < createdOnB) {
      return 1;
    } else if (createdOnA > createdOnB) {
      return -1;
    } else {
      return 0;
    }
  }

  transform(reviews: Review[]): Review[] {
    if (reviews && reviews.length > 0) {
      return reviews.sort(this.compare);
    }
    return [];
  }
}
