import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../environment';
import { Professor } from '../Core/Model/professor.model';

@Injectable({
  providedIn: 'root'
})
export class ProfessorService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/professor`;

  getProfessores(): Observable<Professor[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(professoresDoBackend => 
        professoresDoBackend.map(p => ({
          id: p.id,
          nomeCompleto: p.nome_completo,
          numeroRegistro: p.numero_registro,
          escolaVinculada: p.escola_vinculada,
          dataCadastro: p.dataCadastro,
          ativo: p.ativo,
          programa_ids: p.programa_ids,
          email: p.email 
        }) as Professor)
      )
    );
  }

  criarProfessor(professor: Partial<Professor>): Observable<Professor> {
    return this.http.post<Professor>(this.apiUrl, professor);
  }

  atualizarProfessor(id: number, professor: Partial<Professor>): Observable<Professor> {
    return this.http.patch<Professor>(`${this.apiUrl}/${id}`, professor);
  }

  deletarProfessor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}