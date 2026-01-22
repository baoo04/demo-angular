import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  IgxDialogComponent,
  IgxButtonDirective,
  IgxInputGroupComponent,
  IgxInputDirective,
  IgxLabelDirective,
  IgxDialogTitleDirective,
  IgxDialogActionsDirective,
} from 'igniteui-angular';
import { PostStore } from '../../../stores/posts.store';
import { Post } from '../../../models/posts.model';

@Component({
  standalone: true,
  selector: 'app-post-form-modal',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    IgxDialogComponent,
    IgxButtonDirective,
    IgxInputGroupComponent,
    IgxInputDirective,
    IgxLabelDirective,
    IgxDialogTitleDirective,
    IgxDialogActionsDirective,
  ],
  templateUrl: './post-form.modal.html',
  styleUrls: ['./post-form.modal.scss'],
})
export class PostFormModal {
  @Output() saved = new EventEmitter<void>();

  @ViewChild('dialog', { static: true })
  dialog!: IgxDialogComponent;

  post: Post | null = null;
  isEditMode = false;

  form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    body: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  constructor(private store: PostStore) {}

  open(post?: Post) {
    if (post) {
      this.post = post;
      this.isEditMode = true;

      this.form.reset({
        title: post.title,
        body: post.body,
      });
      this.form.markAsPristine();
    } else {
      this.post = null;
      this.isEditMode = false;
      this.form.reset();
    }
    this.dialog.open();
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const req$ =
      this.isEditMode && this.post
        ? this.store.update(this.post.id, value)
        : this.store.create(value);

    req$.subscribe(() => {
      this.dialog.close();
      this.form.reset();
      this.saved.emit();
    });
  }

  cancel() {
    this.dialog.close();
    this.form.reset();
  }
}
