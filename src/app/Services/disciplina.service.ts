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
          id: d.id,
          nome: d.nome || d.descricao,
          codigo: d.codigo || d.sigla,
          curso: d.curso || 'Não informado',
          cargaHoraria: d.cargaHoraria,
          tipo: d.tipo,
          classificacao: d.classificacao,
          descricao: d.descricao || '',
          ativo: d.ativo ?? true,
          objetivos: d.objetivos || [],
          conteudo: d.conteudo || [],
          metodologia: d.metodologia || [],
          avaliacao: d.avaliacao || [], 
          expanded: false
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
