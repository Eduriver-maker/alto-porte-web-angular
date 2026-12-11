import {
  booleanAttribute,
  Component,
  inject,
  Input,
  output,
} from '@angular/core';
import { Router } from '@angular/router';
import { initialSearch, searchParams, type SearchValues } from '../search';
import { categories } from '../taxonomy';
import { Button, Icon } from './ui';

@Component({
  selector: 'ap-search-bar',
  imports: [Button, Icon],
  templateUrl: './search-bar.html',
})
export class SearchBar {
  private readonly router = inject(Router);
  private local = initialSearch;
  @Input() value?: SearchValues;
  @Input({ transform: booleanAttribute }) compact = false;
  readonly valuesChange = output<SearchValues>();
  readonly searched = output<void>();
  protected readonly categories = categories;

  protected get values() {
    return this.value ?? this.local;
  }

  protected set(patch: Partial<SearchValues>) {
    const next = { ...this.values, ...patch };
    if (this.value) this.valuesChange.emit(next);
    else this.local = { ...this.local, ...next };
  }

  protected submit(event: SubmitEvent) {
    event.preventDefault();
    if (this.value) this.searched.emit();
    else {
      const query = searchParams({
        ...initialSearch,
        ...this.values,
        q: this.values.q.trim(),
      });
      void this.router.navigateByUrl('/propiedades?' + query);
    }
  }
}
