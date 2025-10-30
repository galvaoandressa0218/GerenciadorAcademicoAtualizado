import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';

// Interface Programa CORRIGIDA
export interface Programa {
  id?: number;
  // idDisciplina: number; <-- Linha Removida
  ementa: string;
  objetivos: string;
  conteudo_programatico: string;
  metodologia: string;
  sistema_avaliacao: string;
  ativo: boolean;
  // Adicionando os IDs que podem vir da resposta do backend (ProgramaResponseDTO)
  disciplina_ids?: number[];
  professores_ids?: number[];
  referencia_ids?: number[];
}

@Injectable({
  providedIn: 'root'
})
export class ProgramaService {
  private http = inject(HttpClient);
  // Endpoint do backend para programas
  private apiUrl = `${environment.apiUrl}/programa`; 

  getAll(): Observable<Programa[]> {
    return this.http.get<Programa[]>(this.apiUrl);
  }

  getById(id: number): Observable<Programa> {
    return this.http.get<Programa>(`${this.apiUrl}/${id}`);
  }

  // Não existe getByDisciplinaId no backend controller
  /*
  getByDisciplinaId(idDisciplina: number): Observable<Programa> {
    return this.http.get<Programa>(`${this.apiUrl}/disciplina/${idDisciplina}`);
  }
  */

  create(programa: Omit<Programa, 'id' | 'ativo' | 'disciplina_ids' | 'professores_ids' | 'referencia_ids'>): Observable<Programa> {
    // Envia apenas os dados de criação
    const createData = {
        ementa: programa.ementa,
        objetivos: programa.objetivos,
        conteudo_programatico: programa.conteudo_programatico,
        metodologia: programa.metodologia,
        sistema_avaliacao: programa.sistema_avaliacao,
        ativo: true // Definido como true por padrão na criação
    };
    return this.http.post<Programa>(this.apiUrl, createData);
  }

  update(id: number, programa: Partial<Programa>): Observable<Programa> {
     // Garante que apenas campos atualizáveis sejam enviados
     const updateData: Partial<Programa> = {};
     if (programa.ementa !== undefined) updateData.ementa = programa.ementa;
     if (programa.objetivos !== undefined) updateData.objetivos = programa.objetivos;
     if (programa.conteudo_programatico !== undefined) updateData.conteudo_programatico = programa.conteudo_programatico;
     if (programa.metodologia !== undefined) updateData.metodologia = programa.metodologia;
     if (programa.sistema_avaliacao !== undefined) updateData.sistema_avaliacao = programa.sistema_avaliacao;
     if (programa.ativo !== undefined) updateData.ativo = programa.ativo;
     if (programa.professores_ids !== undefined) updateData.professores_ids = programa.professores_ids; // Permite atualizar professores associados

    return this.http.patch<Programa>(`${this.apiUrl}/${id}`, updateData);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }}
