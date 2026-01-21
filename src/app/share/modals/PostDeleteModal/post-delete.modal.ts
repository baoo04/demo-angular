import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Post } from '../../../models/posts.model';
import { PostStore } from '../../../stores/posts.store';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, CommonModule],
  templateUrl: './post-delete.modal.html',
  styleUrls: ['./post-delete.modal.scss'],
})
export class PostDeleteModal {
  constructor(
    private store: PostStore,
    @Inject(MAT_DIALOG_DATA) public data: Post,
    private dialogRef: MatDialogRef<PostDeleteModal>,
  ) {}

  confirm() {
    this.store.delete(this.data.id).subscribe(() => {
      this.dialogRef.close();
    });
  }

  cancel() {
    this.dialogRef.close();
  }
}
