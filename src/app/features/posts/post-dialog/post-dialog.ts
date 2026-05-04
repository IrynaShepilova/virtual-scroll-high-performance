import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

import { Comment } from '../../../core/models/comment.model';
import { Post } from '../../../core/models/post.model';

export interface PostDialogData {
  post: Post;
  comments: Comment[];
}

@Component({
  selector: 'app-post-dialog',
  imports: [MatDialogModule, DatePipe],
  templateUrl: './post-dialog.html',
  styleUrl: './post-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostDialog {
  readonly data = inject<PostDialogData>(MAT_DIALOG_DATA);

  readonly post = this.data.post;
  readonly comments = this.data.comments;
}
