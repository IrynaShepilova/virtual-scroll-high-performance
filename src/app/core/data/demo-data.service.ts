import { Injectable } from '@angular/core';

import { Comment } from '../models/comment.model';
import { Post } from '../models/post.model';
import { User } from '../models/user.model';
import {
  generateCommentsForPost,
  generatePosts,
  generateUsers,
} from './data-generator';

@Injectable({
  providedIn: 'root',
})
export class DemoDataService {
  readonly users: User[] = generateUsers(1000);
  readonly posts: Post[] = generatePosts(10000, this.users);

  getCommentsForPost(postId: number): Comment[] {
    return generateCommentsForPost(postId);
  }
}
