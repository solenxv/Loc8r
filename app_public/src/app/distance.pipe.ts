import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'distance'
})
export class DistancePipe implements PipeTransform {
  transform(distance: number): string {
    if (distance === null || distance === undefined || isNaN(distance)) {
      return '0m';
    }
    let numDistance = Number(distance);
    let unit = 'm';
    if (numDistance > 1000) {
      numDistance = Number((numDistance / 1000).toFixed(1));
      unit = 'km';
    } else {
      numDistance = Math.round(numDistance);
    }
    return numDistance + unit;
  }
}