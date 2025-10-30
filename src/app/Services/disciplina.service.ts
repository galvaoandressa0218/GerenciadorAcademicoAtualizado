// src/app/Services/disciplina.service.ts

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
          id_disciplina: d.id_disciplina,
          sigla: d.sigla,
          descricao: d.descricao,
          carga_horaria: d.carga_horaria,
          tipo: d.tipo,
          classificacao: d.classificacao,
          ativo: d.ativo,
          programa_id: d.programa_id,
          curso: 'Não informado', // O DTO do backend não fornece esta informação
          expanded: false
  
        }) as Disciplina)
      )
    );
  }

  getDisciplinaById(id: number): Observable<Disciplina> {
    // NOTA: Este endpoint SÓ retorna dados da Disciplina, não do Programa.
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