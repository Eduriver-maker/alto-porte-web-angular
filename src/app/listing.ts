import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  Input,
  signal,
  computed,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { properties, fmt, priceLabel, type Property } from '../data';
import {
  emptyFilters,
  hasBedrooms,
  hasBathrooms,
  initialSearch,
  matchesFilters,
  readSearch,
  rememberListing,
  searchParams,
  type SearchState,
  type SearchValues,
} from '../search';
import { categories, subcategoriesFor } from '../taxonomy';
import { Favorites, Features, PropertyCard } from './cards';
import { MoreFilters } from './listing-filters';
import { MapCanvas, Pin } from './map';
import { SearchBar } from './search-bar';
import { Button, Container, Icon, Link, Photo, SelectField } from './ui';

type View = 'grid' | 'list' | 'map';
type Sort = 'relevancia' | 'menor' | 'mayor' | 'area';
const PAGE_SIZE = 6;

@Component({
  selector: 'ap-map-view',
  imports: [Features, Link, MapCanvas, Photo, Pin],
  templateUrl: './map-view.html',
})
export class MapView {
  @Input({ required: true }) items!: Property[];
  protected selectedId?: string;
  protected readonly priceLabel = priceLabel;

  protected get cur(): Property | undefined {
    return (
      this.items.find((property) => property.id === this.selectedId) ??
      this.items[0]
    );
  }

  protected pinLabel(property: Property) {
    const thousands = property.price / 1000;
    return (
      '$' +
      (property.price >= 1000 && property.period
        ? thousands.toFixed(1)
        : Math.round(thousands)) +
      'k'
    );
  }
}

@Component({
  selector: 'ap-listing',
  imports: [
    Button,
    Container,
    Icon,
    SearchBar,
    SelectField,
    MapView,
    MoreFilters,
    PropertyCard,
  ],
  templateUrl: './listing.html',
  host: {
    '(window:scroll)': 'updateDock()',
    '(window:resize)': 'updateDock()',
  },
})
export class Listing {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly urlUpdate = {};
  private readonly filterState = signal(initialSearch);
  private readonly sortState = signal<Sort>('relevancia');
  private readonly favoritesOnly = signal(false);
  private readonly searchRegion =
    viewChild<ElementRef<HTMLElement>>('searchRegion');
  private readonly searchDock =
    viewChild<ElementRef<HTMLElement>>('searchDock');
  protected readonly favs = inject(Favorites).items;
  protected readonly PAGE = PAGE_SIZE;
  protected readonly categoryOptions = [
    '',
    ...categories.map((category) => category.name),
  ];
  protected readonly viewOptions = [
    { id: 'grid', icon: 'layout-grid', label: 'Cuadrícula' },
    { id: 'list', icon: 'list', label: 'Lista' },
    { id: 'map', icon: 'map', label: 'Mapa' },
  ] as const;
  protected view: View = 'grid';
  protected shown = PAGE_SIZE;
  protected drawer = false;
  protected scrolled = false;
  protected editing = false;
  protected dockHeight = 0;

  protected get f() {
    return this.filterState();
  }
  protected get sort() {
    return this.sortState();
  }
  protected get onlyFavs() {
    return this.favoritesOnly();
  }
  protected get subcategoryOptions() {
    return ['', ...subcategoriesFor(this.f.type)];
  }
  protected get layout() {
    return this.view === 'list' ? 'list' : 'grid';
  }
  protected get visibleCount() {
    return Math.min(this.shown, this.results().length);
  }

  protected readonly results = computed(() => {
    const filters = this.f;
    const favorites = this.onlyFavs ? this.favs() : null;
    const results = properties.filter(
      (property) =>
        matchesFilters(property, filters) &&
        (!favorites || favorites.includes(property.id)),
    );
    const sort = this.sort;
    if (sort === 'menor') results.sort((a, b) => a.price - b.price);
    if (sort === 'mayor') results.sort((a, b) => b.price - a.price);
    if (sort === 'area') results.sort((a, b) => b.area - a.area);
    return results;
  });

  protected readonly active = computed(() => {
    const f = this.f;
    const filters: { label: string; clear: () => void }[] = [];
    if (f.min !== '')
      filters.push({
        label: `Desde ${fmt(+f.min)}`,
        clear: () => this.set({ min: '' }),
      });
    if (f.max !== '') {
      const suffix = f.op === 'Alquilar' ? '/mes' : '';
      filters.push({
        label: `Hasta ${fmt(+f.max)}${suffix}`,
        clear: () => this.set({ max: '' }),
      });
    }
    if (f.beds)
      filters.push({
        label: `${f.beds}+ habitaciones`,
        clear: () => this.set({ beds: 0 }),
      });
    if (f.baths)
      filters.push({
        label: `${f.baths}+ baños`,
        clear: () => this.set({ baths: 0 }),
      });
    if (f.parking)
      filters.push({
        label: `${f.parking}+ parqueos`,
        clear: () => this.set({ parking: 0 }),
      });
    if (f.area !== '')
      filters.push({
        label: `Desde ${f.area} m²`,
        clear: () => this.set({ area: '' }),
      });
    if (f.areaMax !== '')
      filters.push({
        label: `Hasta ${f.areaMax} m²`,
        clear: () => this.set({ areaMax: '' }),
      });
    if (f.project)
      filters.push({
        label: 'Proyectos nuevos',
        clear: () => this.set({ project: false }),
      });
    for (const tag of f.tags) {
      filters.push({
        label: tag,
        clear: () => this.set({ tags: f.tags.filter((item) => item !== tag) }),
      });
    }
    return filters;
  });

  constructor() {
    this.loadQuery();
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => {
        if (this.router.currentNavigation()?.extras.info !== this.urlUpdate)
          this.loadQuery();
      });
    afterNextRender(() => this.updateDock());
  }

  private loadQuery() {
    const query = new URLSearchParams();
    const params = this.route.snapshot.queryParamMap;
    for (const key of params.keys) {
      for (const value of params.getAll(key)) query.append(key, value);
    }
    this.filterState.set(readSearch(query));
    const sort = query.get('sort');
    this.sortState.set(
      sort === 'menor' || sort === 'mayor' || sort === 'area'
        ? sort
        : 'relevancia',
    );
    const view = query.get('view');
    this.view = view === 'map' || view === 'list' ? view : 'grid';
    this.shown = Math.max(PAGE_SIZE, Number(query.get('shown')) || PAGE_SIZE);
    this.favoritesOnly.set(query.get('favorites') === '1');
    rememberListing(this.listingUrl());
  }

  private listingUrl() {
    const params = searchParams(this.f);
    if (this.sort !== 'relevancia') params.set('sort', this.sort);
    if (this.view !== 'grid') params.set('view', this.view);
    if (this.onlyFavs) params.set('favorites', '1');
    if (this.shown > PAGE_SIZE) params.set('shown', String(this.shown));
    return '/propiedades?' + params;
  }

  private updateUrl() {
    const href = this.listingUrl();
    rememberListing(href);
    void this.router.navigateByUrl(href, {
      replaceUrl: true,
      info: this.urlUpdate,
      scroll: 'manual',
    });
  }

  protected updateDock() {
    const height = this.searchDock()?.nativeElement.offsetHeight ?? 0;
    if (height > 100) this.dockHeight = height;
    this.scrolled =
      (this.searchRegion()?.nativeElement.getBoundingClientRect().top ??
        Infinity) <= 64;
  }

  protected showResults() {
    this.editing = false;
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
    document.getElementById('results')?.scrollIntoView();
  }

  protected set(patch: Partial<SearchState>) {
    this.shown = PAGE_SIZE;
    this.filterState.update((previous) => ({ ...previous, ...patch }));
    this.updateUrl();
  }

  protected changeMain(values: SearchValues) {
    this.set({
      ...values,
      beds: hasBedrooms(values.type, values.subcategory) ? this.f.beds : 0,
      baths: hasBathrooms(values.type, values.subcategory) ? this.f.baths : 0,
      ...(values.op !== this.f.op ? { min: '', max: '', project: false } : {}),
    });
  }

  protected resetAdditional() {
    this.set(emptyFilters);
  }

  protected resetSearch() {
    this.favoritesOnly.set(false);
    this.set(initialSearch);
  }

  protected setSort(sort: Sort) {
    this.sortState.set(sort);
    this.updateUrl();
  }

  protected setView(view: View) {
    this.view = view;
    this.updateUrl();
  }

  protected setOnlyFavs(value: boolean) {
    this.favoritesOnly.set(value);
    this.updateUrl();
  }

  protected setShown(shown: number) {
    this.shown = shown;
    this.updateUrl();
  }
}
