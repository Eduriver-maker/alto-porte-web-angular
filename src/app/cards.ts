import {
  Component,
  inject,
  Injectable,
  Input,
  output,
  signal,
} from '@angular/core';
import { priceLabel, type Property } from '../data';
import { Icon, Link, Photo, Tag } from './ui';

@Injectable({ providedIn: 'root' })
export class Favorites {
  private readonly ids = signal<string[]>([]);
  readonly items = this.ids.asReadonly();

  toggle(id: string) {
    this.ids.update((items) =>
      items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
    );
  }
}

@Component({
  selector: '[apFeat]',
  imports: [Icon],
  host: { class: 'inline-flex items-center gap-1.5 text-sm text-muted' },
  template:
    '<svg [apIcon]="icon" class="size-4 text-brand"></svg><ng-content />',
})
export class Feature {
  @Input({ required: true }) icon!: string;
}

@Component({
  selector: 'ap-features',
  imports: [Feature],
  templateUrl: './features.html',
})
export class Features {
  @Input({ required: true }) p!: Property;
}

@Component({
  selector: 'ap-favorite-button',
  imports: [Icon],
  templateUrl: './favorite-button.html',
})
export class FavoriteButton {
  @Input() on = false;
  @Input() appearance = '';
  readonly favorite = output<void>();

  protected toggle(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.favorite.emit();
  }
}

@Component({
  selector: 'ap-property-card',
  imports: [Icon, Link, Photo, Tag, FavoriteButton, Features],
  templateUrl: './property-card.html',
})
export class PropertyCard {
  @Input({ required: true }) p!: Property;
  @Input() layout: 'grid' | 'list' = 'grid';
  private readonly favorites = inject(Favorites);
  protected readonly priceLabel = priceLabel;

  protected get fav() {
    return this.favorites.items().includes(this.p.id);
  }
  protected get list() {
    return this.layout === 'list';
  }
  protected get extraTags() {
    return this.p.tags.filter((tag) => tag !== this.p.tag);
  }

  protected tagTone(tag: string) {
    return tag === 'Destacado' || tag === 'Exclusiva'
      ? 'gold'
      : tag === 'Preventa'
        ? 'brand'
        : 'white';
  }

  protected toggleFavorite() {
    this.favorites.toggle(this.p.id);
  }
}
