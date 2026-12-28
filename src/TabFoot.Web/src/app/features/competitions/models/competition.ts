export interface CompetitionRequest {
  readonly descricao: string;
  readonly dataInicio: string;
  readonly dataTermino: string;
  readonly pontoVitoria: number;
  readonly pontoEmpate: number;
}

export interface CompetitionResponse extends CompetitionRequest {
  readonly id: string;
  readonly dataHoraInclusao: string;
  readonly dataHoraUltimaAlteracao: string;
}

export type CompetitionOrder = 'DataInicio' | 'DataTermino' | 'Descricao';

/** Filters and sorting of the search. An empty string means no filter. */
export interface CompetitionFilter {
  readonly descricao: string;
  readonly dataInicio: string;
  readonly dataTermino: string;
  readonly orderBy: CompetitionOrder;
  readonly descending: boolean;
}
