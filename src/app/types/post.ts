export interface PostFilters {
  id?: number;
  title?: string;
  body?: string;
}

export interface PostQueryParams {
  page: number;
  limit: number;
  search: string;
  filters?: PostFilters;
}
