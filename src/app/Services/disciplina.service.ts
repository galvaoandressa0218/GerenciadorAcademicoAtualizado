import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../environment';
import { Disciplina } from '../Core/Model/disciplina.model';

@Injectable({
  providedIn: 'root'
})
export class DisciplinaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/disciplina`;

  getDisciplinas(): Observable<Disciplina[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(disciplinasDoBackend =>
        disciplinasDoBackend.map(d => ({
          // --- CORREÇÕES AQUI ---
          id_disciplina: d.id_disciplina,  // Mapeia a PK correta
          nome: d.nome,                  // Mapeia o campo 'nome'
          codigo: d.sigla,               // Mapeia 'sigla' para 'codigo'
          cargaHoraria: d.carga_horaria, // Mapeia 'carga_horaria' para 'cargaHoraria'
          tipo: d.tipo,
          classificacao: d.classificacao,
          descricao: d.descricao,
          programa_id: d.programa_id,
          // --- FIM DAS CORREÇÕES ---
          
          // Campos duplicados/antigos no modelo do frontend
          id: d.id_disciplina,
          sigla: d.sigla,
          curso: d.curso || 'Não informado',
          ativo: d.ativo ?? true,
          expanded: false,
          objetivos: d.objetivos || [],
          conteudo: d.conteudo || [],
          metodologia: d.metodologia || [],
          avaliacao: d.avaliacao || []
        }) as Disciplina)
      )
    );
  }

  getDisciplinaById(id: number): Observable<Disciplina> {
    return this.http.get<Disciplina>(`${this.apiUrl}/${id}`);
  }

  criarDisciplina(disciplina: Partial<Disciplina>): Observable<Disciplina> {
    return this.http.post<Disciplina>(this.apiUrl, disciplina);
  }

  atualizarDisciplina(id: number, disciplina: Partial<Disciplina>): Observable<Disciplina> {
    return this.http.patch<Disciplina>(`${this.apiUrl}/${id}`, disciplina);
  }

  deletarDisciplina(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}