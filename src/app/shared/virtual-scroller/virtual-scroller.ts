import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  computed,
  contentChild,
  ElementRef,
  HostListener,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { MeasureItemDirective } from './measure-item.directive';

type VisibleItem<T> = {
  item: T;
  index: number;
  top: number;
};

@Component({
  selector: 'app-virtual-scroller',
  imports: [NgTemplateOutlet, MeasureItemDirective],
  templateUrl: './virtual-scroller.html',
  styleUrl: './virtual-scroller.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VirtualScroller<T> {
  readonly items = input.required<readonly T[]>();
  readonly itemHeight = input(120);
  readonly overscan = input(5);

  readonly itemTemplate = contentChild.required<TemplateRef<unknown>>(TemplateRef);

  protected readonly viewportRef = viewChild<ElementRef<HTMLDivElement>>('viewport');

  protected readonly scrollTop = signal(0);
  protected readonly viewportHeight = signal(0);
  private readonly measuredHeights = signal<Record<number, number>>({});

  protected readonly itemOffsets = computed(() => {
    const items = this.items();
    const measuredHeights = this.measuredHeights();
    const estimatedHeight = this.itemHeight();

    const offsets: number[] = new Array(items.length);
    let acc = 0;

    for (let i = 0; i < items.length; i++) {
      offsets[i] = acc;
      acc += measuredHeights[i] ?? estimatedHeight;
    }

    return offsets;
  });

  protected readonly totalHeight = computed(() => {
    const items = this.items();
    const measuredHeights = this.measuredHeights();
    const estimatedHeight = this.itemHeight();

    let total = 0;

    for (let i = 0; i < items.length; i++) {
      total += measuredHeights[i] ?? estimatedHeight;
    }

    return total;
  });

  protected readonly visibleRange = computed(() => {
    const items = this.items();
    const offsets = this.itemOffsets();
    const scrollTop = this.scrollTop();
    const viewportHeight = this.viewportHeight();
    const overscan = this.overscan();
    const estimatedHeight = this.itemHeight();

    if (!items.length) {
      return { start: 0, end: 0 };
    }

    const viewportBottom = scrollTop + viewportHeight;

    let start = 0;
    while (
      start < items.length &&
      offsets[start] + (this.measuredHeights()[start] ?? estimatedHeight) < scrollTop
      ) {
      start++;
    }

    let end = start;
    while (
      end < items.length &&
      offsets[end] < viewportBottom
      ) {
      end++;
    }

    start = Math.max(0, start - overscan);
    end = Math.min(items.length, end + overscan);

    return { start, end };
  });

  protected readonly visibleItems = computed<VisibleItem<T>[]>(() => {
    const items = this.items();
    const offsets = this.itemOffsets();
    const { start, end } = this.visibleRange();

    return items.slice(start, end).map((item, localIndex) => {
      const index = start + localIndex;

      return {
        item,
        index,
        top: offsets[index],
      };
    });
  });

  onScroll(event: Event): void {
    const target = event.target as HTMLDivElement;
    this.scrollTop.set(target.scrollTop);
  }

  onItemHeightChange(event: { index: number; height: number }): void {
    const current = this.measuredHeights()[event.index];

    if (current === event.height) {
      return;
    }

    this.measuredHeights.update((heights) => ({
      ...heights,
      [event.index]: event.height,
    }));
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateViewportHeight();
  }

  ngAfterViewInit(): void {
    queueMicrotask(() => {
      this.updateViewportHeight();
    });
  }

  private updateViewportHeight(): void {
    const viewport = this.viewportRef()?.nativeElement;
    if (!viewport) {
      return;
    }

    this.viewportHeight.set(viewport.clientHeight);
  }

  scrollToTop(): void {
    const viewport = this.viewportRef()?.nativeElement;

    if (!viewport) {
      return;
    }

    viewport.scrollTop = 0;
    this.scrollTop.set(0);
  }

}
