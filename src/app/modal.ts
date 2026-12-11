import {
  afterNextRender,
  Directive,
  ElementRef,
  inject,
  OnDestroy,
  output,
} from '@angular/core';

@Directive({
  selector: '[apModal]',
  host: { '(document:keydown)': 'handleKeys($event)' },
})
export class Modal implements OnDestroy {
  private readonly root =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly opener =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  private readonly overflow = document.body.style.overflow;
  readonly dismiss = output<void>();

  constructor() {
    document.body.style.overflow = 'hidden';
    afterNextRender(() => this.focusable()[0]?.focus());
  }

  private focusable() {
    return Array.from(
      this.root.querySelectorAll<HTMLElement>(
        'button, a[href], input, select, textarea, [tabindex="0"]',
      ),
    ).filter(
      (element) =>
        !element.matches(':disabled') && element.getClientRects().length > 0,
    );
  }

  protected handleKeys(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.dismiss.emit();
    }
    if (event.key !== 'Tab') return;
    const items = this.focusable();
    const first = items[0];
    const last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  ngOnDestroy() {
    document.body.style.overflow = this.overflow;
    this.opener?.focus();
  }
}
