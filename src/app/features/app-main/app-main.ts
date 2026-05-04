import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { AppStore } from '../../core/state/app.store';
import { PostsPanel } from '../posts/posts-panel/posts-panel';
import { UsersPanel } from '../users/users-panel/users-panel';

@Component({
  selector: 'app-main',
  imports: [UsersPanel, PostsPanel],
  templateUrl: './app-main.html',
  styleUrl: './app-main.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppMain {
  private readonly store = inject(AppStore);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private hasRestoredFromUrl = false;
  private isWritingUrl = false;

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      if (this.isWritingUrl) {
        return;
      }

      this.store.restoreFromQueryParams({
        users: params.get('users'),
        search: params.get('search'),
        sort: params.get('sort'),
      });

      this.hasRestoredFromUrl = true;
    });

    effect(() => {
      if (!this.hasRestoredFromUrl) {
        return;
      }

      const users = this.store.getSelectedUsersParam();
      const search = this.store.postSearch().trim();
      const sort = this.store.sort();

      const current = this.route.snapshot.queryParamMap;

      const same =
        (current.get('users') ?? null) === users &&
        (current.get('search') ?? null) === (search || null) &&
        (current.get('sort') ?? null) === sort;

      if (same) {
        return;
      }

      this.isWritingUrl = true;

      void this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          users,
          search: search || null,
          sort,
        },
        replaceUrl: true,
      }).finally(() => {
        this.isWritingUrl = false;
      });
    });
  }
}
