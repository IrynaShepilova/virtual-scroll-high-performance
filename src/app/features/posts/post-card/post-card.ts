import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Post } from '../../../core/models/post.model';

@Component({
  selector: 'app-post-card',
  imports: [DatePipe],
  templateUrl: './post-card.html',
  styleUrl: './post-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostCard {
  readonly post = input.required<Post>();
  readonly index = input.required<number>();

  readonly openPost = output<void>();
  readonly moveFocus = output<{ index: number; direction: -1 | 1 }>();
}
