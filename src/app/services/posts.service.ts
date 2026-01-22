import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Post } from '../models/posts.model';
import { environment } from '../environment/environment.dev';

@Injectable({ providedIn: 'root' })
export class PostService {
  private API_URL = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getPosts(params?: { page?: number; limit?: number; search?: string }) {
    const query: Record<string, number | string> = {};

    if (params?.page !== undefined) {
      query['page'] = params.page;
    }

    if (params?.limit !== undefined) {
      query['limit'] = params.limit;
    }

    if (params?.search !== undefined) {
      query['search'] = params.search;
    }

    return this.http.get<{ data: Post[]; total: number }>(`${this.API_URL}/posts`, {
      params: query,
    });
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
