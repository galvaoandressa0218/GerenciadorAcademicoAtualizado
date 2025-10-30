import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Curso } from '../../Core/Model/cursos.model';
import { CursoService } from '../../Services/curso.service';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagina.curso.html',
  styleUrls: ['./pagina.curso.css']
})
export class CursosComponent implements OnInit {
  private cursoService = inject(CursoService);
  private router = inject(Router);
  private authService = inject(AuthService);

  public cursos = signal<Curso[]>([]);
  public isModalVisible = signal(false);
  public isAdmin = this.authService.isAdmin;

  ngOnInit(): void {
    this.cursoService.getCursos().subscribe(data => {
      this.cursos.set(data);
    });
  }

  openAddModal(): void {
    this.isModalVisible.set(true);
  }

  closeAddModal(): void {
    this.isModalVisible.set(false);
  }

  handleSaveCurso(cursoData: Omit<Curso, 'id'>): void {
    this.cursoService.addCurso(cursoData).subscribe(novoCurso => {
      this.cursos.update(cursosAtuais => [...cursosAtuais, novoCurso]);
      this.closeAddModal();
    });
  }

  // --- FUNÇÃO CORRIGIDA ---
  navigateTo(curso: Curso): void {
    if (curso.id) {
        // ENCAMINHA PARA A ROTA: /app/matriz-curricular/curso/ID_DO_CURSO
        this.router.navigate(['/app/matriz-curricular/curso', curso.id]);
    } else {
        console.error("O curso não possui um ID para navegar.");
    }
  }
}