import { Component, EventEmitter, Output, output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IgxDialogComponent,
  IgxButtonDirective,
  IgxIconComponent,
  IgxDialogTitleDirective,
} from 'igniteui-angular';
import { Post } from '../../../models/posts.model';
import { PostStore } from '../../../stores/posts.store';
import { HotToastService } from '@ngxpert/hot-toast';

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
  constructor(
    private store: PostStore,
    private toast: HotToastService,
  ) {}

  public post: Post | null = null;

  @Output() deleted = new EventEmitter<void>();

  @ViewChild('dialog', { static: true })
  dialog!: IgxDialogComponent;

  open(post: Post) {
    this.post = post;
    this.dialog.open();
  }

  confirm() {
    if (!this.post?.id) return;

    this.store
      .delete(this.post.id)
      .pipe(
        this.toast.observe({
          loading: 'Deleting',
          success: 'Post Deleted Successfully',
          error: 'Can not delete post',
        }),
      )
      .subscribe({
        next: () => {
          this.dialog.close();
          this.deleted.emit();
        },
        error: (err) => console.error(err),
      });
  }

  cancel() {
    this.dialog.close();
    this.post = null;
  }
}
