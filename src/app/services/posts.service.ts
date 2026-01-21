import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Post } from '../models/posts.model';

@Injectable({ providedIn: 'root' })
export class PostService {
  private API_URL = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) {}

  getPosts() {
    return this.http.get<Post[]>(`${this.API_URL}/posts`);
  }

  getPost(id: string) {
    return this.http.get<Post>(`${this.API_URL}/post/${id}`);
  }

  createPost(payload: Partial<Post>) {
    return this.http.post<Post>(`${this.API_URL}/posts`, payload);
  }

  updatePost(id: number, payload: Partial<Post>) {
    return this.http.put<Post>(`${this.API_URL}/posts/${id}`, payload);
  }

  deletePost(id: number) {
    return this.http.delete(`${this.API_URL}/posts/${id}`);
  }
}
