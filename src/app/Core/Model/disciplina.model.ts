// src/app/Core/Model/disciplina.model.ts

export interface Disciplina {
  // Propriedades do DTO do Backend
  id_disciplina: number;
  sigla: string;
  descricao: string;
  carga_horaria: number;
  tipo: string;
  classificacao: string;
  ativo: boolean;
  programa_id: number;
  matrizesCurriculares_ids?: number[];

  // Campo 'curso' que o serviço adiciona
  curso?: string; 

  // Campos de UI
  expanded?: boolean;
}