import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  inject,
  input,
  output,
} from '@angular/core';

@Directive({
  selector: '[appMeasureItem]',
})
export class MeasureItemDirective implements AfterViewInit, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly itemIndex = input.required<number>();
  readonly heightChange = output<{ index: number; height: number }>();

  private resizeObserver?: ResizeObserver;

  ngAfterViewInit(): void {
    this.emitHeight();

    this.resizeObserver = new ResizeObserver(() => {
      this.emitHeight();
    });

    this.resizeObserver.observe(this.elementRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
  }

  private emitHeight(): void {
    const height = Math.ceil(this.elementRef.nativeElement.offsetHeight);

    this.heightChange.emit({
      index: this.itemIndex(),
      height,
    });
  }
}
