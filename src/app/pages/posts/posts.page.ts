import { PostFormModal } from '../../share/modals/PostFormModal/post-form.modal';
import { PostDeleteModal } from '../../share/modals/PostDeleteModal/post-delete.modal';
import { Post } from './../../models/posts.model';
import { PostStore } from './../../stores/posts.store';
import {
  ChangeDetectorRef,
  Component,
  inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  IgxPaginatorComponent,
  IgxButtonDirective,
  IgxInputGroupComponent,
  IgxInputDirective,
  IgxColumnComponent,
  IgxGridComponent,
  IPaginatorResourceStrings,
  IgxCellTemplateDirective,
} from 'igniteui-angular';
import { IFilteringExpressionsTree, IFilteringExpression } from 'igniteui-angular';

@Component({
  standalone: true,
  imports: [
    IgxGridComponent,
    IgxColumnComponent,
    IgxPaginatorComponent,
    IgxButtonDirective,
    IgxInputGroupComponent,
    IgxInputDirective,
    IgxCellTemplateDirective,
    CommonModule,
    PostFormModal,
    PostDeleteModal,
  ],
  templateUrl: './posts.page.html',
  styleUrls: ['./posts.page.scss'],
})
export class PostPage implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  private platformId = inject(PLATFORM_ID);

  public data: Post[] = [];
  public selectOptions = [5, 15, 20, 50];
  public currentPage = 0;
  public pageSize = 15;
  public searchTerm = '';
  private searchTimeout?: number;

  private isFilteringExpression(node: any): node is IFilteringExpression {
    return 'fieldName' in node && 'searchVal' in node;
  }

  private extractFilters(
    tree: IFilteringExpressionsTree,
    result: Record<string, any> = {},
  ): Record<string, any> {
    for (const operand of tree.filteringOperands) {
      if (this.isFilteringExpression(operand)) {
        result[operand.fieldName] = operand.searchVal;
      } else {
        this.extractFilters(operand, result);
      }
    }

    return result;
  }

  @ViewChild('paginator')
  paginator!: IgxPaginatorComponent;

  @ViewChild(IgxGridComponent)
  grid!: IgxGridComponent;

  @ViewChild(PostFormModal) formModal!: PostFormModal;
  @ViewChild(PostDeleteModal) deleteModal!: PostDeleteModal;

  private paginatorResourceStrings: IPaginatorResourceStrings = {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    igx_paginator_label: 'Records per page',
  };

  constructor(private store: PostStore) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.store.posts$.subscribe((posts) => {
      this.data = posts;
    });

    this.fetch();
  }

  fetch() {
    this.store
      .loadPosts({
        page: this.currentPage + 1,
        limit: this.pageSize,
        search: this.searchTerm,
      })
      .subscribe();
  }

  onSearch(term: string) {
    clearTimeout(this.searchTimeout);

    this.searchTimeout = window.setTimeout(() => {
      this.searchTerm = term;
      this.currentPage = 0;
      this.paginator.page = 0;
      this.fetch();
    }, 300);
  }

  onPageChange(page: number) {
    this.currentPage = page;
    this.fetch();
  }

  onGridFilterChange(tree: IFilteringExpressionsTree) {
    if (!tree) return;

    console.log(tree);

    const filters = this.extractFilters(tree);

    this.currentPage = 0;
    this.paginator.page = 0;

    this.store.setFilter(filters);
    this.fetch();
  }

  onPerPageChange(perPage: number) {
    this.pageSize = perPage;
    this.currentPage = 0;
    this.paginator.page = 0;
    this.fetch();
  }

  onPaginatorChange(type: 'page' | 'perPage', value: number) {
    if (type === 'perPage') {
      this.pageSize = value;
      this.paginator.page = 0;
    } else {
      this.currentPage = value;
    }

    this.fetch();
  }

  openCreate() {
    this.formModal.open();
  }

  openEdit(post: Post) {
    this.formModal.open(post);
  }

  openDelete(post: Post) {
    this.deleteModal.open(post);
  }

  public ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      requestAnimationFrame(() => {
        this.paginator.resourceStrings = this.paginatorResourceStrings;
        this.cdr.detectChanges();
        this.pageSize = this.paginator.perPage;
      });
    }
  }
}
