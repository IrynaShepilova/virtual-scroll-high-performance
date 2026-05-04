import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';

import { AppStore } from '../../../core/state/app.store';
import { VirtualScroller } from '../../../shared/virtual-scroller/virtual-scroller';
import { UserCard } from '../user-card/user-card';

@Component({
  selector: 'app-users-panel',
  imports: [VirtualScroller, UserCard],
  templateUrl: './users-panel.html',
  styleUrl: './users-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersPanel {
  private readonly store = inject(AppStore);
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly users = this.store.users;
  readonly selectedUsers = this.store.usersSelected;

  isSelected(userId: number): boolean {
    return this.store.isUserSelected(userId);
  }

  toggleUser(userId: number): void {
    this.store.toggleUser(userId);
  }

  moveFocus(event: { index: number; direction: -1 | 1 }): void {
    const nextIndex = event.index + event.direction;
    const nextButton = this.host.nativeElement.querySelector(
      `[data-user-index="${nextIndex}"]`
    ) as HTMLButtonElement | null;

    if (nextButton instanceof HTMLButtonElement) {
      nextButton.focus();
    }
  }
}
