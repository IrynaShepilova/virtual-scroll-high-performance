import { computed, Injectable, inject, signal } from '@angular/core';

import { DemoDataService } from '../data/demo-data.service';
import { Post } from '../models/post.model';

export type PostSort = 'recent' | 'title';

@Injectable({
  providedIn: 'root',
})
export class AppStore {
  private readonly data = inject(DemoDataService);

  private readonly usersSelectedState = signal<Set<number>>(new Set<number>());
  private readonly postSearchState = signal('');
  private readonly sortState = signal<PostSort>('recent');

  readonly users = this.data.users;
  readonly posts = this.data.posts;

  readonly usersSelected = computed(() => this.usersSelectedState());
  readonly postSearch = computed(() => this.postSearchState());
  readonly sort = computed(() => this.sortState());

  readonly filteredPosts = computed<Post[]>(() => {
    const selected = this.usersSelectedState();
    const search = this.postSearchState().trim().toLowerCase();
    const sort = this.sortState();

    let posts = this.posts;

    if (selected.size > 0) {
      posts = posts.filter((post) => selected.has(post.userId));
    }

    if (search) {
      posts = posts.filter((post) =>
        post.title.toLowerCase().includes(search) ||
        post.body.toLowerCase().includes(search)
      );
    }

    posts = [...posts].sort((a, b) => {
      if (sort === 'recent') {
        return b.createdAt - a.createdAt;
      }

      return a.title.localeCompare(b.title);
    });

    return posts;
  });

  toggleUser(userId: number): void {
    this.usersSelectedState.update((current) => {
      const next = new Set(current);

      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
      }

      return next;
    });
  }

  isUserSelected(userId: number): boolean {
    return this.usersSelectedState().has(userId);
  }

  setSearch(value: string): void {
    this.postSearchState.set(value);
  }

  setSort(value: PostSort): void {
    this.sortState.set(value);
  }

  restoreFromQueryParams(params: {
    users: string | null;
    search: string | null;
    sort: string | null;
  }): void {
    const selectedUsers = new Set<number>();

    if (params.users) {
      for (const rawId of params.users.split(',')) {
        const id = Number(rawId.trim());

        if (Number.isInteger(id) && id > 0) {
          selectedUsers.add(id);
        }
      }
    }

    const sort: PostSort =
      params.sort === 'title' || params.sort === 'recent'
        ? params.sort
        : 'recent';

    this.usersSelectedState.set(selectedUsers);
    this.postSearchState.set(params.search ?? '');
    this.sortState.set(sort);
  }

  getSelectedUsersParam(): string | null {
    const values = Array.from(this.usersSelectedState()).sort((a, b) => a - b);

    return values.length ? values.join(',') : null;
  }

  resetFilters(): void {
    this.usersSelectedState.set(new Set<number>());
    this.postSearchState.set('');
    this.sortState.set('recent');
  }
}
