export interface Disciplina {
sigla: any;
id: any;
  id_disciplina: number;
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
  programa_id?: number;
  objetivos?: string[] | string;
  conteudo?: string[] | string;
  metodologia?: string[] | string;
  avaliacao?: string[] | string;
}