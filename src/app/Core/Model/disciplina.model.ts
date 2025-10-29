export interface Disciplina {
  id: number;
  nome: string;
  codigo: string;
  curso: string;
  cargaHoraria: number;
  tipo: string;
  classificacao: string;
  descricao: string;
  ementa: string;
  ativo?: boolean;
  expanded?: boolean;

  objetivos?: string[] | string;
  conteudo?: string[] | string;
  metodologia?: string[] | string;
  avaliacao?: string[] | string;
}
