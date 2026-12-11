import {
  booleanAttribute,
  Component,
  DestroyRef,
  inject,
  Input,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { NgTemplateOutlet } from '@angular/common';
import { categories } from '../taxonomy';
import { Button, Icon, Isotipo, Link } from './ui';

@Component({ selector: 'ap-logo', imports: [Link], templateUrl: './logo.html' })
export class Logo {
  @Input({ transform: booleanAttribute }) light = false;
}

@Component({
  selector: 'ap-header',
  imports: [Logo, Button, Icon],
  templateUrl: './header.html',
})
export class Header {
  private readonly router = inject(Router);
  protected open = false;
  protected readonly nav = [
    ['/', 'Inicio'],
    ['/propiedades', 'Propiedades'],
    ['/#nosotros', 'Nosotros'],
    ['/#contacto', 'Contacto'],
  ] as const;

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => {
        this.open = false;
      });
  }

  protected go(to: string) {
    this.open = false;
    if (this.router.url === to && to.includes('#')) {
      document.getElementById(to.split('#')[1])?.scrollIntoView();
      return;
    }
    void this.router.navigateByUrl(to);
  }

  protected active(to: string) {
    const path = this.router.url.split(/[?#]/)[0];
    return (
      path === to || (to === '/propiedades' && path.startsWith('/propiedad/'))
    );
  }
}

@Component({
  selector: 'ap-footer',
  imports: [Isotipo, Link, Logo, NgTemplateOutlet],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly year = new Date().getFullYear();
  protected readonly categoryNames = categories.map(
    (category) => category.name,
  );
  protected readonly services = [
    'Búsqueda personalizada',
    'Valuaciones',
    'Financiamiento',
    'Asesoría legal',
    'Vender mi propiedad',
  ];

  protected columnLink(title: string, item: string) {
    return title === 'Propiedades'
      ? '/propiedades?type=' + encodeURIComponent(item)
      : '/#nosotros';
  }
}
