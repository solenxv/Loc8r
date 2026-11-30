import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'htmlLineBreaks'
})
export class HtmlLineBreaksPipe implements PipeTransform {
  transform(text: string): string {
    return text ? text.replace(/\n/g, '<br>') : '';
  }
}
