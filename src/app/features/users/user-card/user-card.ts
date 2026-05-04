import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-card',
  imports: [DatePipe],
  templateUrl: './user-card.html',
  styleUrl: './user-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCard {
  readonly user = input.required<User>();
  readonly selected = input(false);
  readonly index = input.required<number>();

  readonly selectUser = output<void>();
  readonly moveFocus = output<{ index: number; direction: -1 | 1 }>();
}
