import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

import { BaseApiService, QueryParam } from '../services/base-api.service';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { SessionStorageService } from '../services/sessionStorage.service';
import { PAGE_SIZE_OPTION } from '../../const';

interface SharedDomain {
  id?: number;
  name?: string;
}

@Component({
  template: ``,
})
export class BaseListComponent<T extends SharedDomain>
  implements OnInit, OnDestroy
{
  pageSizeOptionKey!: string;
  refreshSub!: Subscription;
  loading = false;
  searchText = '';
  pageSizeOption: number[] = PAGE_SIZE_OPTION;
  pageCount = 0;
  lists: T[] = [];

  param!: QueryParam;

  constructor(
    protected service: BaseApiService<any>,
    protected sessionStorageService: SessionStorageService,
    @Inject('pageSizeKey')
    private pageSizeKey: string,
  ) {
    this.pageSizeOptionKey = this.pageSizeKey;

    this.param = {
      pageSize:
        this.sessionStorageService.getCurrentPageSizeOption(
          this.pageSizeOptionKey,
        ) ?? 25,
      pageIndex: 1,
      sorts: '',
      filters: '',
    };
  }

  ngOnInit(): void {
    this.search();
  }

  search() {
    if (this.loading) {
      return;
    }

    this.loading = true;

    setTimeout(() => {
      const filters: any[] = [
        { field: 'search', operator: 'contains', value: this.searchText },
      ];

      this.param.filters = JSON.stringify(filters);

      this.service.search(this.param).subscribe({
        next: (result: { results: T[]; param: QueryParam }) => {
          this.lists = result.results;
          this.param.rowCount = result.param.rowCount;
          this.loading = false;
        },
        error: (error: any) => {
          this.loading = false;
          console.log(error);
        },
      });
    }, 50);
  }

  onQueryParamsChange(param: NzTableQueryParams): void {
    const { pageSize, pageIndex, sort } = param;

    const sortFound = sort.find((x) => x.value);

    this.param.sorts =
      (sortFound?.key ?? this.param.sorts) +
      (sortFound?.value === 'descend' ? '-' : '');

    this.param.pageSize = pageSize;
    this.param.pageIndex = pageIndex;

    this.sessionStorageService.setPageSizeOptionKey(
      pageSize,
      this.pageSizeOptionKey,
    );

    this.search();
  }

  ngOnDestroy(): void {
    this.refreshSub?.unsubscribe();
  }
}