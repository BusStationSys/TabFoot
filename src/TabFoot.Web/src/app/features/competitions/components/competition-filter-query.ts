import { ParamMap, Params } from '@angular/router';
import { CompetitionFilter, CompetitionOrder } from '../models/competition';

const ORDERS: readonly CompetitionOrder[] = ['DataInicio', 'DataTermino', 'Descricao'];
const DEFAULT_ORDER: CompetitionOrder = 'DataInicio';
const MAX_PAGE = 100_000;

/** Reads the search from the URL. Invalid values fall back to the defaults. */
export function readFilter(params: ParamMap): CompetitionFilter {
  return {
    descricao: (params.get('descricao') ?? '').slice(0, 75),
    dataInicio: readDate(params.get('dataInicio')),
    dataTermino: readDate(params.get('dataTermino')),
    orderBy: ORDERS.find((order) => order === params.get('orderBy')) ?? DEFAULT_ORDER,
    descending: params.get('descending') !== 'false',
  };
}

export function readPageNumber(params: ParamMap): number {
  const page = Number(params.get('pageNumber'));

  return Number.isInteger(page) && page >= 1 && page <= MAX_PAGE ? page : 1;
}

/** Defaults become `null`, which keeps them out of the URL. */
export function toQueryParams(filter: CompetitionFilter, pageNumber = 1): Params {
  return {
    descricao: filter.descricao || null,
    dataInicio: filter.dataInicio || null,
    dataTermino: filter.dataTermino || null,
    orderBy: filter.orderBy === DEFAULT_ORDER ? null : filter.orderBy,
    descending: filter.descending ? null : false,
    pageNumber: pageNumber === 1 ? null : pageNumber,
  };
}

export function hasFilters(filter: CompetitionFilter): boolean {
  return !!(filter.descricao || filter.dataInicio || filter.dataTermino);
}

function readDate(value: string | null): string {
  return value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
}
