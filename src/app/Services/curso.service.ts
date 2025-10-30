import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // Importado 'of'
import { Curso } from '../../app/Core/Model/cursos.model';
import { environment } from './../environment';

// Dados Mockados para simular a resposta do backend
const MOCKED_CURSOS: Curso[] = [
    {
        id: 1,
        nome: 'Engenharia de Software',
        turno: 'Noturno',
        campus: 'Salvador',
        habilitacao: 'Bacharelado',
        cargaHoraria: 3200
    },
    {
        id: 2,
        nome: 'Sistemas de Informação',
        turno: 'Vespertino',
        campus: 'Feira de Santana',
        habilitacao: 'Bacharelado',
        cargaHoraria: 3000
    },
    {
        id: 3,
        nome: 'Análise e Desenvolvimento de Sistemas',
        turno: 'Matutino',
        campus: 'Salvador',
        habilitacao: 'Tecnólogo',
        cargaHoraria: 2400
    }
];

@Injectable({
  providedIn: 'root'
})
export class CursoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/cursos`;

  // MOCK ADICIONADO: Retorna dados estáticos
  getCursos(): Observable<Curso[]> {
    // Retorna a lista mockada empacotada como um Observable
    return of(MOCKED_CURSOS); 
  }

  // Mantém a lógica de adição (POST real)
  addCurso(curso: Omit<Curso, 'id'>): Observable<Curso> {
    // Para simplificar o fluxo, vamos mockar o retorno de sucesso também
    const novoCursoComId: Curso = {
        ...curso,
        id: MOCKED_CURSOS.length + 1 // Simula um novo ID
    };
    // Adicionar à lista mockada para testes simples em tempo real (opcional)
    MOCKED_CURSOS.push(novoCursoComId);
    return of(novoCursoComId); 
    
    // LINHA ORIGINAL (COM API REAL):
    // return this.http.post<Curso>(this.apiUrl, curso);
  }
}