import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  effect,
  inject,
  viewChild,
  computed,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

import { DemoDataService } from '../../../core/data/demo-data.service';
import { AppStore, PostSort } from '../../../core/state/app.store';
import { Post } from '../../../core/models/post.model';
import { VirtualScroller } from '../../../shared/virtual-scroller/virtual-scroller';
import { PostCard } from '../../posts/post-card/post-card';
import { PostDialog } from '../../posts/post-dialog/post-dialog';

@Component({
  selector: 'app-posts-panel',
  imports: [VirtualScroller, PostCard, FormsModule],
  templateUrl: './posts-panel.html',
  styleUrl: './posts-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostsPanel {
  protected readonly store = inject(AppStore);
  private readonly data = inject(DemoDataService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);

  private readonly searchInput$ = new Subject<string>();

  readonly posts = this.store.filteredPosts;
  readonly sort = this.store.sort;
  readonly search = this.store.postSearch;
  readonly scroller = viewChild(VirtualScroller<Post>);

  searchValue = '';

  private readonly host = inject(ElementRef<HTMLElement>);

  moveFocus(event: { index: number; direction: -1 | 1 }): void {
    const nextIndex = event.index + event.direction;
    const nextButton = this.host.nativeElement.querySelector(
      `[data-post-index="${nextIndex}"]`
    ) as HTMLButtonElement | null;

    if (nextButton instanceof HTMLButtonElement) {
      nextButton.focus();
    }
  }

  constructor() {
    this.searchValue = this.store.postSearch();

    this.searchInput$
      .pipe(
        debounceTime(200),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((value) => {
        this.store.setSearch(value);
      });

    let isFirstRun = true;

    effect(() => {
      this.store.usersSelected();
      this.store.postSearch();
      this.store.sort();

      if (isFirstRun) {
        isFirstRun = false;
        return;
      }

      queueMicrotask(() => {
        this.scroller()?.scrollToTop();
      });
    });

  }

  onSearchInput(value: string): void {
    this.searchValue = value;
    this.searchInput$.next(value);
  }

  setSort(value: PostSort): void {
    this.store.setSort(value);
  }

  openPostDialog(post: Post): void {
    this.dialog.open(PostDialog, {
      data: {
        post,
        comments: this.data.getCommentsForPost(post.id),
      },
      width: '800px',
      maxWidth: '90vw',
      autoFocus: false,
    });
  }

  resetFilters(): void {
    this.searchValue = '';
    this.store.resetFilters();
  }

  readonly hasActiveFilters = computed(() => {
    return (
      this.store.usersSelected().size > 0 ||
      this.store.postSearch().trim().length > 0 ||
      this.store.sort() !== 'recent'
    );
  });

}
