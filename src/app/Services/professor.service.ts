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
    // Retorna o objeto bruto da API (snake_case), que corresponde à interface Professor.
    return this.http.get<Professor[]>(this.apiUrl); 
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