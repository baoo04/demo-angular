import { MatInputModule } from '@angular/material/input';
import { PostFormModal } from '../../share/modals/PostFormModal/post-form.modal';
import { PostDeleteModal } from '../../share/modals/PostDeleteModal/post-delete.modal';
import { Post } from './../../models/posts.model';
import { PostStore } from './../../stores/posts.store';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { PostService } from '../../services/posts.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    CommonModule,
  ],
  templateUrl: './posts.page.html',
  styleUrls: ['./posts.page.scss'],
})
export class PostPage implements OnInit {
  ngOnInit(): void {
    this.store.posts$.subscribe((posts) => {
      this.dataSource.data = posts;
    });

    this.store.loadPosts();
  }

  constructor(
    private store: PostStore,
    private dialog: MatDialog,
    private postService: PostService,
  ) {}

  toastr = inject(ToastrService);

  showSuccess() {
    this.toastr.success('Success!');
  }

  readonly searchQuery = new FormControl('', [Validators.required, Validators.email]);

  displayedColumns = ['id', 'title', 'body', 'actions'];
  dataSource = new MatTableDataSource<Post>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  search(value: string) {
    this.dataSource.filter = value.trim().toLowerCase();
  }

  openCreate() {
    this.dialog
      .open(PostFormModal)
      .afterClosed()
      .subscribe((result) => {
        if (!result) return;
        this.postService.createPost(result).subscribe({
          next: () => {
            this.toastr.success('Create post successfully');
          },
          error: () => {
            this.toastr.error('Create post failed');
          },
        });
      });
  }

  openEdit(post: Post) {
    this.dialog
      .open(PostFormModal, {
        data: post,
      })
      .afterClosed()
      .subscribe((result) => {
        if (!result) return;
        this.postService.updatePost(result.id, result).subscribe({
          next: () => {
            this.toastr.success('Update post successfully');
          },

          error: () => {
            this.toastr.error('Update post failed');
          },
        });
        this.showSuccess();
      });
  }

  openDelete(post: Post) {
    this.dialog
      .open(PostDeleteModal, { data: post })
      .afterClosed()
      .subscribe((confirmed) => {
        if (!confirmed) return;
        this.toastr.success('Delete post successfully');
      });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }
}
