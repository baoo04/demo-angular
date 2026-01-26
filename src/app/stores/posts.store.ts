import { Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { Post } from '../models/posts.model';
import { PostService } from '../services/posts.service';
import { PostFilters, PostQueryParams } from '../types/post';

@Injectable({ providedIn: 'root' })
export class PostStore {
  constructor(private postService: PostService) {}
  private postsSubject = new BehaviorSubject<Post[]>([]);
  readonly posts$ = this.postsSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  readonly loading$ = this.loadingSubject.asObservable();

  private filterSubject = new BehaviorSubject<PostFilters>({});
  readonly filters$ = this.filterSubject.asObservable();

  loadPosts(params: PostQueryParams) {
    this.loadingSubject.next(true);

    const filters = this.filterSubject.getValue();

    return this.postService.getPosts({ ...params, filters }).pipe(
      tap({
        next: (posts) => {
          this.postsSubject.next(posts);
          this.loadingSubject.next(false);
        },
        error: () => {
          this.loadingSubject.next(false);
        },
      }),
    );
  }

  create(post: Partial<Post>) {
    return this.postService.createPost(post).pipe(
      tap((newPost) => {
        this.postsSubject.next([newPost, ...this.postsSubject.getValue()]);
      }),
    );
  }

  update(id: number, post: Partial<Post>) {
    return this.postService.updatePost(id, post).pipe(
      tap((updated) => {
        const list = this.postsSubject.getValue().map((p) => (p.id === id ? updated : p));
        this.postsSubject.next(list);
      }),
    );
  }

  delete(id: number) {
    return this.postService.deletePost(id).pipe(
      tap(() => {
        this.postsSubject.next(this.postsSubject.getValue().filter((p) => p.id !== id));
      }),
    );
  }

  setFilter(filters: PostFilters) {
    this.filterSubject.next(filters);
  }
}
