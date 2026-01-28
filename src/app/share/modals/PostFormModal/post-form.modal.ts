import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
import { FORM_ERRORS } from '../validate/error';
import { HotToastService } from '@ngxpert/hot-toast';

@Component({
  selector: 'app-post-form-modal',
  standalone: true,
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
export class PostFormModal implements OnInit {
  constructor(
    private fb: FormBuilder,
    private store: PostStore,
    private toast: HotToastService,
  ) {}

  public formErrors = FORM_ERRORS;
  public form!: FormGroup;
  public post: Post | null = null;
  public isEditMode = false;

  ngOnInit(): void {
    this.form = this.fb.group({
      title: ['', Validators.compose([Validators.required])],
      body: ['', Validators.compose([Validators.required])],
    });
  }

  @Output() saved = new EventEmitter<void>();

  @ViewChild('dialog', { static: true })
  dialog!: IgxDialogComponent;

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

    req$
      .pipe(
        this.toast.observe({
          loading: this.isEditMode ? 'Updating' : 'Creating',
          success: this.isEditMode ? 'Update Successfully!' : 'Create Successfully!',
          error: this.isEditMode ? 'Error Updating Post' : 'Can not create post',
        }),
      )
      .subscribe({
        next: () => {
          this.dialog.close();
          this.form.reset();
          this.saved.emit();
        },
        error: (err) => {
          console.log(err);
        },
      });
  }

  cancel() {
    this.dialog.close();
    this.form.reset();
  }
}
