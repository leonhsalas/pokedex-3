import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'weightFormat', standalone: true })
export class WeightFormatPipe implements PipeTransform {
  transform(hg: number): string {
    if (!hg) return '—';
    return `${(hg / 10).toFixed(1)} kg`;
  }
}
