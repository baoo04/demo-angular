import { Component, EventEmitter, Output, output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IgxDialogComponent,
  IgxButtonDirective,
  IgxRippleDirective,
  IgxIconComponent,
  IgxDialogTitleDirective, // ✅ Thêm
  IgxDialogActionsDirective, // ✅ Thêm
} from 'igniteui-angular';
import { Post } from '../../../models/posts.model';
import { PostStore } from '../../../stores/posts.store';

@Component({
  standalone: true,
  selector: 'app-post-delete-dialog',
  imports: [
    CommonModule,
    IgxDialogComponent,
    IgxButtonDirective,
    IgxIconComponent,
    IgxDialogTitleDirective,
  ],
  templateUrl: './post-delete.modal.html',
  styleUrls: ['./post-delete.modal.scss'],
})
export class PostDeleteModal {
  @Output() deleted = new EventEmitter<void>();

  @ViewChild('dialog', { static: true })
  dialog!: IgxDialogComponent;

  post: Post | null = null;

  constructor(private store: PostStore) {}

  open(post: Post) {
    this.post = post;
    this.dialog.open();
  }

  confirm() {
    if (!this.post?.id) return;

    this.store.delete(this.post.id).subscribe(() => {
      this.dialog.close();
      this.post = null;
      this.deleted.emit();
    });
  }

  cancel() {
    this.dialog.close();
    this.post = null;
  }
}
