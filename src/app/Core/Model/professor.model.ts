import { MatrizCurricular } from "./matriz.model";

export interface Professor {
  id: number;
  nome_completo: string; 
  numero_registro: number | null; 
  escola_vinculada: string;
  ativo: boolean;
  
  programa_ids?: number[];
}