import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { PostStore } from '../../../stores/posts.store';
import { Post } from '../../../models/posts.model';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, MatDialogModule, MatButtonModule, MatInputModule, CommonModule],
  templateUrl: './post-form.modal.html',
  styleUrls: ['./post-form.modal.scss'],
})
export class PostFormModal {
  form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    body: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  constructor(
    private store: PostStore,
    @Inject(MAT_DIALOG_DATA) public data: Post | null,
    public dialogRef: MatDialogRef<PostFormModal>,
  ) {
    if (data) this.form.patchValue(data);
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const req$ = this.data ? this.store.update(this.data.id, value) : this.store.create(value);

    req$.subscribe(() => this.dialogRef.close());
  }
}
