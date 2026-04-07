import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'heightFormat', standalone: true })
export class HeightFormatPipe implements PipeTransform {
  transform(dm: number): string {
    if (!dm) return '—';
    return `${(dm / 10).toFixed(1)} m`;
  }
}
