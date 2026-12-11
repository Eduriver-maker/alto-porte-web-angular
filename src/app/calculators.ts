import {
  Component,
  Input,
  OnChanges,
  output,
  SimpleChanges,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import type { Property } from '../data';
import {
  monthlyPayment,
  purchasingCapacity,
  rentalReturn,
  rentalBudget,
} from '../finance';
import { isLand } from '../taxonomy';
import { Icon, InputField, Label } from './ui';

const money = (value: number) =>
  new Intl.NumberFormat('es-SV', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value);

const valid = (value: string, min = 0, max = Infinity) =>
  value.trim() !== '' &&
  Number.isFinite(+value) &&
  +value >= min &&
  +value <= max;

@Component({
  selector: 'ap-number-field',
  imports: [InputField, Label],
  templateUrl: './number-field.html',
})
export class NumberField {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: string;
  @Input() min = 0;
  @Input() max?: number;
  @Input() step = 'any';
  @Input() slider?: { max: number; step: number };
  readonly valueChange = output<string>();
  protected readonly valid = valid;
}

@Component({
  selector: 'ap-calc-result',
  imports: [Icon],
  templateUrl: './calc-result.html',
})
export class CalculatorResult {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: string | null;
  @Input({ required: true }) note!: string;
}

type Tab = 'mortgage' | 'capacity' | 'yield' | 'budget';

@Component({
  selector: 'ap-calculators',
  imports: [CalculatorResult, Icon, NgTemplateOutlet, NumberField],
  templateUrl: './calculators.html',
})
export class Calculators implements OnChanges {
  @Input({ required: true }) property!: Property;
  protected readonly money = money;
  protected tab: Tab = 'mortgage';
  protected tabs: { id: Tab; label: string }[] = [];
  protected price = '';
  protected down = '20';
  protected rate = '';
  protected years = '20';
  protected monthlyExtras = '0';
  protected income = '';
  protected debt = '0';
  protected share = '30';
  protected deposit = '0';
  protected rent = '';
  protected costs = '0';
  protected occupancy = '100';
  protected annualExpenses = '0';
  protected services = '0';
  protected maintenance = '0';
  protected otherExpenses = '0';
  protected depositMonths = '1';

  ngOnChanges(changes: SimpleChanges) {
    if (!changes['property']) return;
    const rental = this.property.op === 'Alquiler';
    if (rental)
      this.tabs = [{ id: 'budget', label: 'Presupuesto de alquiler' }];
    else {
      this.tabs = [
        { id: 'mortgage', label: 'Cuota hipotecaria' },
        { id: 'capacity', label: 'Capacidad de compra' },
      ];
      if (!isLand(this.property.subcategory))
        this.tabs.push({ id: 'yield', label: 'Rentabilidad de alquiler' });
    }
    this.tab = this.tabs[0].id;
    this.price = String(this.property.price);
    this.rent = rental ? this.price : '';
  }

  protected get principal() {
    return +this.price * (1 - +this.down / 100);
  }
  protected get payment() {
    return monthlyPayment(this.principal, +this.rate, +this.years);
  }

  protected get mortgageReady() {
    return (
      valid(this.price, 0.01) &&
      valid(this.down, 0, 100) &&
      valid(this.rate, 0, 100) &&
      valid(this.years, 1, 50) &&
      valid(this.monthlyExtras)
    );
  }

  protected get capacityReady() {
    return (
      valid(this.income, 0.01) &&
      valid(this.debt) &&
      valid(this.share, 1, 100) &&
      valid(this.rate, 0, 100) &&
      valid(this.years, 1, 50) &&
      valid(this.deposit)
    );
  }

  protected get capacity() {
    return purchasingCapacity(
      +this.income,
      +this.debt,
      +this.share,
      +this.rate,
      +this.years,
      +this.deposit,
    );
  }

  protected get yieldReady() {
    return (
      valid(this.price, 0.01) &&
      valid(this.costs) &&
      valid(this.rent) &&
      valid(this.occupancy, 0, 100) &&
      valid(this.annualExpenses)
    );
  }

  protected get yieldResult() {
    return rentalReturn(
      +this.price,
      +this.costs,
      +this.rent,
      +this.occupancy,
      +this.annualExpenses,
    );
  }

  protected get budgetReady() {
    return (
      valid(this.income, 0.01) &&
      valid(this.share, 1, 100) &&
      valid(this.rent) &&
      valid(this.services) &&
      valid(this.maintenance) &&
      valid(this.otherExpenses) &&
      valid(this.depositMonths, 0, 24)
    );
  }

  protected get budget() {
    return rentalBudget(
      +this.income,
      +this.share,
      +this.rent,
      +this.services,
      +this.maintenance,
      +this.otherExpenses,
      +this.depositMonths,
    );
  }

  protected moveTab(event: KeyboardEvent, index: number) {
    const count = this.tabs.length;
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % count;
        break;
      case 'ArrowLeft':
        next = (index + count - 1) % count;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.tab = this.tabs[next].id;
    document.getElementById('tab-' + this.tab)?.focus();
  }
}
