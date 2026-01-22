import { Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { Post } from '../models/posts.model';
import { PostService } from '../services/posts.service';

@Injectable({ providedIn: 'root' })
export class PostStore {
  constructor(private postService: PostService) {}
  private postsSubject = new BehaviorSubject<Post[]>([]);
  posts$ = this.postsSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  loadPosts(params?: { page: number; limit: number; search: string }) {
    this.loadingSubject.next(true);
    this.postService.getPosts(params).subscribe({
      next: (posts: any) => {
        this.postsSubject.next(posts);
        this.loadingSubject.next(false);
      },
      error: (err) => {
        console.error('Load posts failed:', err);
        this.loadingSubject.next(false);
      },
    });
  }

  create(post: Partial<Post>) {
    return this.postService.createPost(post).pipe(
      tap((newPost) => {
        this.postsSubject.next([newPost, ...this.postsSubject.value]);
      }),
    );
  }

  update(id: number, post: Partial<Post>) {
    return this.postService.updatePost(id, post).pipe(
      tap((updated) => {
        const list = this.postsSubject.value.map((p) => (p.id === id ? updated : p));
        this.postsSubject.next(list);
      }),
    );
  }

  delete(id: number) {
    return this.postService.deletePost(id).pipe(
      tap(() => {
        this.postsSubject.next(this.postsSubject.value.filter((p) => p.id !== id));
      }),
    );
  }
}
