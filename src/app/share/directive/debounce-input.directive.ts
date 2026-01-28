import { Directive, OnDestroy, Output, Input, HostListener, EventEmitter } from '@angular/core';

@Directive({
  selector: '[appDebounceInput]',
  standalone: true,
})
export class DebounceInputDirective implements OnDestroy {
  @Input() debounceTime = 300;
  @Output() debounceChange = new EventEmitter<string>();

  private timeoutId?: number;

  @HostListener('input', ['$event.target.value'!])
  onInput(value: string) {
    clearTimeout(this.timeoutId);

    this.timeoutId = window.setTimeout(() => {
      this.debounceChange.emit(value);
    }, this.debounceTime);
  }
  ngOnDestroy(): void {
    clearTimeout(this.timeoutId);
  }
}
