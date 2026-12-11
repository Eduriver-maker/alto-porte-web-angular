import {
  Component,
  DestroyRef,
  inject,
  Input,
  output,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { priceLabel, properties, type Property } from '../data';
import { areaLabel, listingHref } from '../search';
import { isLand } from '../taxonomy';
import { Calculators } from './calculators';
import { FavoriteButton, Favorites, PropertyCard } from './cards';
import { ContactDialog, WhatsAppAction } from './contact';
import { MapCanvas, Pin } from './map';
import { Modal } from './modal';
import { Button, Container, Icon, Link, Photo, Tag } from './ui';

@Component({
  selector: 'ap-lightbox',
  imports: [Icon, Modal, Photo],
  templateUrl: './lightbox.html',
})
export class Lightbox {
  @Input({ required: true }) imgs!: string[];
  @Input({ required: true }) index!: number;
  readonly indexChange = output<number>();
  readonly close = output<void>();
}

@Component({
  selector: 'ap-property-metrics',
  imports: [Icon],
  templateUrl: './property-metrics.html',
})
export class PropertyMetrics {
  @Input({ required: true }) p!: Property;

  protected get items() {
    const p = this.p;
    return [
      ...(p.beds > 0
        ? [{ icon: 'bed-double', value: p.beds, label: 'Habitaciones' }]
        : []),
      ...(p.baths > 0
        ? [{ icon: 'bath', value: p.baths, label: 'Baños' }]
        : []),
      ...(p.parking > 0
        ? [{ icon: 'car', value: p.parking, label: 'Parqueos' }]
        : []),
      {
        icon: 'maximize-2',
        value: p.area.toLocaleString('en-US') + ' m²',
        label: areaLabel(p),
      },
      ...(!isLand(p.subcategory) && p.landArea !== undefined
        ? [
            {
              icon: 'maximize-2',
              value: `${p.landArea.toLocaleString('en-US')} ${p.landAreaUnit || 'm²'}`,
              label: 'Área de terreno',
            },
          ]
        : []),
    ];
  }
}

@Component({
  selector: 'ap-detail',
  imports: [
    Button,
    Container,
    Icon,
    Link,
    Photo,
    Tag,
    Calculators,
    ContactDialog,
    FavoriteButton,
    Lightbox,
    MapCanvas,
    Pin,
    PropertyCard,
    PropertyMetrics,
    WhatsAppAction,
  ],
  templateUrl: './detail.html',
})
export class Detail {
  private readonly route = inject(ActivatedRoute);
  private readonly favorites = inject(Favorites);
  protected readonly favs = this.favorites.items;
  protected readonly property = signal<Property | undefined>(undefined);
  protected readonly shared = signal('');
  protected readonly priceLabel = priceLabel;
  protected readonly isLand = isLand;
  protected photo = 0;
  protected lb: number | null = null;
  protected contact = false;
  protected gallery: string[] = [];
  protected similar: Property[] = [];
  protected specs: [string, string][] = [];

  constructor() {
    this.route.paramMap
      .pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe((params) => {
        const property = properties.find(
          (item) => item.id === params.get('id'),
        );
        this.property.set(property);
        this.photo = 0;
        this.lb = null;
        this.contact = false;
        this.shared.set('');
        if (property) {
          this.gallery = [...new Set([property.img, ...property.gallery])];
          this.similar = properties
            .filter(
              (item) => item.id !== property.id && item.op === property.op,
            )
            .slice(0, 3);
          this.specs = this.propertySpecs(property);
        }
      });
  }

  protected get listingHref() {
    return listingHref;
  }
  protected toggleFav(id: string) {
    this.favorites.toggle(id);
  }

  protected async share() {
    try {
      await navigator.clipboard.writeText(location.href);
      this.shared.set('Enlace copiado');
    } catch {
      this.shared.set('Copia la URL del navegador');
    }
  }

  private propertySpecs(p: Property): [string, string][] {
    const operation =
      p.op === 'Alquiler'
        ? 'Alquiler mensual'
        : p.op === 'Proyecto nuevo'
          ? 'Proyecto nuevo en venta'
          : 'Venta';
    const specs: [string, string][] = [
      ['Operación', operation],
      ['Categoría', p.type],
      ['Subcategoría', p.subcategory],
      [areaLabel(p), p.area.toLocaleString('en-US') + ' m²'],
    ];
    if (p.landArea !== undefined && !isLand(p.subcategory)) {
      specs.push([
        'Área de terreno',
        `${p.landArea.toLocaleString('en-US')} ${p.landAreaUnit || 'm²'}`,
      ]);
    }
    if (p.beds > 0) specs.push(['Habitaciones', String(p.beds)]);
    if (p.baths > 0) specs.push(['Baños', String(p.baths)]);
    if (p.parking > 0) specs.push(['Parqueos', String(p.parking)]);
    specs.push(['Zona', p.zone]);
    return specs;
  }
}
