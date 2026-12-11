import { Component, Input } from '@angular/core';

@Component({ selector: 'ap-map-canvas', templateUrl: './map-canvas.html' })
export class MapCanvas {
  @Input() className = '';
}

@Component({
  selector: 'button[apPin]',
  host: {
    type: 'button',
    class:
      'absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold shadow-lift transition hover:z-20 hover:scale-110',
    '[class]':
      "active ? 'bg-navy text-white scale-110' : 'bg-brand text-white'",
    '[style.left.%]': 'x',
    '[style.top.%]': 'y',
  },
  template: `
    {{ label }}
    <span
      class="absolute left-1/2 top-full size-2.5 -translate-x-1/2 -translate-y-1.5 rotate-45"
      [class]="active ? 'bg-navy' : 'bg-brand'"
    ></span>
  `,
})
export class Pin {
  @Input({ required: true }) x!: number;
  @Input({ required: true }) y!: number;
  @Input({ required: true }) label!: string;
  @Input() active = false;
}
