import {
  booleanAttribute,
  Component,
  Directive,
  inject,
  Input,
} from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { Router } from '@angular/router';

const fieldClasses =
  'h-12 w-full rounded-2xl border border-line bg-white px-4 text-[0.95rem] text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-mist placeholder:text-muted';

@Directive({ selector: 'input[apField]', host: { class: fieldClasses } })
export class InputField {}

@Directive({
  selector: 'select[apField]',
  host: { class: fieldClasses + ' appearance-auto pr-8' },
})
export class SelectField {}

@Directive({
  selector: '[apContainer]',
  host: { class: 'mx-auto max-w-[1320px] px-5 lg:px-8' },
})
export class Container {}

@Directive({
  selector: '[apLabel]',
  host: {
    class:
      'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted',
  },
})
export class Label {}

const variants = {
  primary:
    'bg-brand text-white hover:bg-brand-700 shadow-[0_10px_24px_-10px_rgb(39_69_228/0.8)]',
  gold: 'bg-gold text-navy hover:brightness-95',
  outline:
    'border border-line bg-white text-navy hover:border-brand hover:text-brand',
  soft: 'bg-mist text-navy hover:bg-[#c6dbff]',
  light: 'bg-white text-navy hover:bg-mist',
  dark: 'bg-navy text-white hover:bg-brand-800',
};
const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[0.95rem]',
  lg: 'h-14 px-8 text-base',
};

@Directive({
  selector: 'button[apButton], a[apButton]',
  host: {
    class:
      'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50',
    '[class]': 'appearance',
  },
})
export class Button {
  @Input() variant: keyof typeof variants = 'primary';
  @Input() size: keyof typeof sizes = 'md';

  get appearance() {
    return sizes[this.size] + ' ' + variants[this.variant];
  }
}

@Directive({
  selector: 'a[apLink]',
  host: { '[attr.href]': 'href', '(click)': 'navigate($event)' },
})
export class Link {
  private readonly router = inject(Router);
  private readonly location = inject(LocationStrategy);
  @Input('apLink') to = '/';

  get href() {
    return this.location.prepareExternalUrl(this.to);
  }

  navigate(event: MouseEvent) {
    if (
      event.button ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    void this.router.navigateByUrl(this.to);
  }
}

@Directive({
  selector: 'img[apPhoto]',
  host: {
    '[attr.src]': 'src',
    '[attr.srcset]': 'srcset',
    '[attr.sizes]': 'sizes',
    decoding: 'async',
  },
})
export class Photo {
  @Input() apPhoto = '';
  @Input() sizes = '100vw';

  get optimized() {
    return /^\/(img)\/(palmira|villa|townhouses|proyecto|terreno|industrial|bodega|comercial|corporativo|reunion|firma|asesoria|asesora|equipo)\.jpg$/.test(
      this.apPhoto,
    );
  }

  get src() {
    return this.optimized
      ? this.apPhoto.replace(/\.jpg$/, '.webp')
      : this.apPhoto;
  }

  get srcset() {
    return this.optimized
      ? `${this.apPhoto.replace(/\.jpg$/, '-640.webp')} 640w, ${this.src} 1600w`
      : null;
  }
}

@Component({
  selector: 'svg[apIcon]',
  host: {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  },
  template: '<svg:use [attr.href]="\'/img/icons.svg#\' + apIcon"></svg:use>',
})
export class Icon {
  @Input({ required: true }) apIcon!: string;
}

@Component({
  selector: '[apEyebrow]',
  host: {
    class:
      'inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em]',
    '[class]': "light ? 'text-gold' : 'text-brand'",
  },
  template:
    '<span class="h-px w-8" [class]="light ? \'bg-gold\' : \'bg-brand\'"></span><ng-content />',
})
export class Eyebrow {
  @Input({ transform: booleanAttribute }) light = false;
}

@Directive({
  selector: '[apIsotipo]',
  host: {
    'aria-hidden': 'true',
    class: 'inline-block',
    '[style.background-color]': 'color',
    '[style.mask]': "'url(/img/isotipo.svg) center / contain no-repeat'",
  },
})
export class Isotipo {
  @Input() color = 'currentColor';
}

@Directive({
  selector: '[apTag]',
  host: {
    class: 'rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
    '[class]': 'appearance',
  },
})
export class Tag {
  @Input() tone: 'white' | 'gold' | 'brand' = 'white';

  get appearance() {
    return {
      gold: 'bg-gold text-navy',
      brand: 'bg-brand text-white',
      white: 'bg-white/95 text-navy backdrop-blur',
    }[this.tone];
  }
}

@Directive({
  selector: 'button[apChip]',
  host: {
    class:
      'min-h-11 shrink-0 rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200',
    '[class]':
      "active ? 'border-brand bg-brand text-white' : 'border-line bg-white text-ink hover:border-brand hover:text-brand'",
    '[attr.aria-pressed]': 'active',
  },
})
export class Chip {
  @Input() active = false;
}
