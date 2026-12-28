import { inject, Service } from '@angular/core';
import { EMPTY, expand, Observable, reduce } from 'rxjs';
import { PagedResult } from '../../../core/models/paged-result';
import { ApiService } from '../../../core/services/api';
import { CompetitionFilter, CompetitionRequest, CompetitionResponse } from '../models/competition';

const PATH = 'competicoes';
const MAX_PAGE_SIZE = 200;

@Service()
export class CompetitionApiService {
  private readonly api = inject(ApiService);

  getPage(
    filter: CompetitionFilter,
    pageNumber: number,
    pageSize: number,
  ): Observable<PagedResult<CompetitionResponse>> {
    return this.api.get<PagedResult<CompetitionResponse>>(PATH, {
      ...filter,
      pageNumber,
      pageSize,
    });
  }

  /** Reads every page, one at a time, and emits once with all the records. */
  getAll(filter: CompetitionFilter): Observable<readonly CompetitionResponse[]> {
    return this.getPage(filter, 1, MAX_PAGE_SIZE).pipe(
      expand((page) =>
        page.hasNextPage ? this.getPage(filter, page.pageNumber + 1, MAX_PAGE_SIZE) : EMPTY,
      ),
      reduce(
        (all: readonly CompetitionResponse[], page: PagedResult<CompetitionResponse>) => [
          ...all,
          ...page.data,
        ],
        [],
      ),
    );
  }

  getById(id: string): Observable<CompetitionResponse> {
    return this.api.get<CompetitionResponse>(this.pathOf(id));
  }

  create(request: CompetitionRequest): Observable<CompetitionResponse> {
    return this.api.post<CompetitionResponse, CompetitionRequest>(PATH, request);
  }

  update(id: string, request: CompetitionRequest): Observable<void> {
    return this.api.put<void, CompetitionRequest>(this.pathOf(id), request);
  }

  delete(id: string): Observable<void> {
    return this.api.delete<void>(this.pathOf(id));
  }

  private pathOf(id: string): string {
    return `${PATH}/${encodeURIComponent(id)}`;
  }
}
