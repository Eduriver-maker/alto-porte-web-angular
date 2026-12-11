import { Component, Input, output } from '@angular/core';
import { hasBathrooms, hasBedrooms, type SearchState } from '../search';
import { isLand, webTags } from '../taxonomy';
import { Modal } from './modal';
import { Button, Chip, Icon, InputField, Label, SelectField } from './ui';

@Component({
  selector: 'ap-count-filter',
  imports: [Label, SelectField],
  templateUrl: './count-filter.html',
})
export class CountFilter {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: number;
  readonly valueChange = output<number>();
}

@Component({
  selector: 'ap-more-filters',
  imports: [Modal, Icon, Button, Chip, InputField, Label, CountFilter],
  templateUrl: './more-filters.html',
})
export class MoreFilters {
  @Input({ required: true }) f!: SearchState;
  @Input({ required: true }) count!: number;
  readonly close = output<void>();
  readonly resetFilters = output<void>();
  readonly filterChange = output<Partial<SearchState>>();

  protected readonly hasBedrooms = hasBedrooms;
  protected readonly hasBathrooms = hasBathrooms;
  protected readonly isLand = isLand;
  protected readonly webTags = webTags;
  protected readonly priceKeys = ['min', 'max'] as const;
  protected readonly areaKeys = ['area', 'areaMax'] as const;

  protected get invalidPrice() {
    return this.f.min !== '' && this.f.max !== '' && +this.f.min > +this.f.max;
  }

  protected get invalidArea() {
    return (
      this.f.area !== '' &&
      this.f.areaMax !== '' &&
      +this.f.area > +this.f.areaMax
    );
  }

  protected set(patch: Partial<SearchState>) {
    this.filterChange.emit(patch);
  }

  protected setRange(key: 'min' | 'max' | 'area' | 'areaMax', value: string) {
    this.set({ [key]: value });
  }

  protected toggleTag(tag: string) {
    const tags = this.f.tags;
    this.set({
      tags: tags.includes(tag)
        ? tags.filter((entry) => entry !== tag)
        : [...tags, tag],
    });
  }

  protected submit(event: SubmitEvent) {
    event.preventDefault();
    if (!this.invalidPrice && !this.invalidArea) this.close.emit();
  }
}
