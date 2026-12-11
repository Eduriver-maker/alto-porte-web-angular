import { Component } from '@angular/core';
import { properties } from '../data';
import { PropertyCard } from './cards';
import { ContactDialog } from './contact';
import { SearchBar } from './search-bar';
import { Button, Container, Eyebrow, Icon, Isotipo, Link, Photo } from './ui';

@Component({
  selector: 'ap-home-hero',
  imports: [Photo, SearchBar],
  templateUrl: './home-hero.html',
})
export class Hero {
  protected readonly hero = {
    src: '/img/hero-palmira.png',
    alt: 'Casa Palmira con piscina, Santa Tecla',
    desktopFocus: '50% 42%',
    mobileFocus: '48% 30%',
  };
}

@Component({
  selector: 'ap-featured',
  imports: [Button, Container, Eyebrow, Icon, Link, PropertyCard],
  templateUrl: './featured.html',
})
export class Featured {
  protected readonly feat = properties.filter((property) =>
    [
      'casa-palmira',
      'villa-coatepeque',
      'townhouses-vista-verde',
      'local-escalon',
      'terreno-mirador',
    ].includes(property.id),
  );

  protected scroll(carousel: HTMLElement, direction: number) {
    carousel.scrollBy({
      left: direction * 420,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  }
}

@Component({
  selector: 'ap-zones',
  imports: [Container, Eyebrow, Icon, Link, Photo],
  templateUrl: './zones.html',
})
export class Zones {
  protected readonly tiles = [
    { t: 'Residencial', img: 'palmira', icon: 'house' },
    { t: 'Comercial', img: 'comercial', icon: 'building-2' },
    { t: 'Industrial', img: 'industrial', icon: 'factory' },
    { t: 'Corporativo', img: 'corporativo', icon: 'landmark' },
    { t: 'Recreativo y Turístico', img: 'villa', icon: 'palmtree' },
    { t: 'Desarrollo de Proyectos', img: 'proyecto', icon: 'building-2' },
  ].map((tile) => ({
    ...tile,
    to: '/propiedades?type=' + encodeURIComponent(tile.t),
  }));
}

@Component({
  selector: 'ap-why',
  imports: [Container, Eyebrow, Icon, Photo],
  templateUrl: './why.html',
})
export class Why {
  protected readonly skills = [
    {
      i: 'handshake',
      t: 'Atención personalizada',
      d: 'Entendemos las necesidades de cada cliente y ofrecemos un trato único en cada transacción.',
    },
    {
      i: 'compass',
      t: 'Seguimiento de objetivos',
      d: 'Te acompañamos durante todo el proceso, de la primera visita a la firma.',
    },
    {
      i: 'wallet',
      t: 'Actualización sobre créditos',
      d: 'Te informamos sobre las opciones y condiciones de financiamiento disponibles.',
    },
  ];
}

@Component({
  selector: 'ap-home-contact',
  imports: [Button, Container, ContactDialog, Eyebrow, Icon, Isotipo],
  templateUrl: './home-contact.html',
})
export class HomeContact {
  protected contact = false;
}

@Component({
  selector: 'ap-home',
  imports: [Hero, Featured, Zones, Why, HomeContact],
  templateUrl: './home.html',
})
export class Home {}
