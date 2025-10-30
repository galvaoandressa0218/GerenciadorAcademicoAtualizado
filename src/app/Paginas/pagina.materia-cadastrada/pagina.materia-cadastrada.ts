import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DisciplinaService } from '../../Services/disciplina.service';
import { Disciplina } from '../../Core/Model/disciplina.model';
import { AuthService } from '../../Services/auth.service';
import { ProgramaService } from '../../Services/programa.service';
import { BotaoAdicionarComponent } from '../../Shared/Botão/botao.adicionar/botao.adicionar';
// VERIFIQUE ESTA LINHA: Deve ser FormularioAdicionarDisciplinaComponent
import { FormularioAdicionarDisciplinaComponent } from '../../Shared/Formulario/formulario.adicionar-disciplina/formulario.adicionar-disciplina';


@Component({
  selector: 'app-materias-cadastradas',
  standalone: true,
  // VERIFIQUE ESTA LINHA: Deve ser FormularioAdicionarDisciplinaComponent
  imports: [CommonModule, BotaoAdicionarComponent, FormularioAdicionarDisciplinaComponent],
  templateUrl: './pagina.materia-cadastrada.html',
  styleUrls: ['./pagina.materia-cadastrada.css']
})
export class MateriasCadastradasComponent implements OnInit {
  private disciplinaService = inject(DisciplinaService);
  private authService = inject(AuthService);
  private programaService = inject(ProgramaService);
  private router = inject(Router);

  public materias = signal<Disciplina[]>([]);
  public isLoading = signal(true);
  public isModalVisible = signal(false);
  public selectedMateria = signal<Disciplina | null>(null);
  public isAdmin = this.authService.isAdmin;

  ngOnInit(): void {
    this.loadMaterias();
  }

  loadMaterias(): void {
    this.isLoading.set(true);
    this.disciplinaService.getDisciplinas().subscribe({
      next: (data) => {
        this.materias.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error("Erro ao buscar matérias cadastradas:", err);
        this.isLoading.set(false);
      }
    });
  }

  navigateToDetail(materia: Disciplina): void {
    this.router.navigate(['/app/materia', materia.id_disciplina]);
  }

  openAddModal(): void {
    this.selectedMateria.set(null);
    this.isModalVisible.set(true);
  }

  handleCloseModal(): void {
    this.isModalVisible.set(false);
  }

  handleSaveNewDiscipline(disciplinaData: Partial<Disciplina>): void {
    const operation = disciplinaData.id_disciplina
      ? this.disciplinaService.atualizarDisciplina(disciplinaData.id_disciplina, disciplinaData)
      : this.disciplinaService.criarDisciplina(disciplinaData);

    operation.subscribe({
      next: () => {
        this.handleCloseModal();
        this.loadMaterias();
      },
      error: (err) => console.error('Erro ao salvar disciplina:', err)
    });
  }

  onEdit(materia: Disciplina): void {
    this.selectedMateria.set(materia);
    this.isModalVisible.set(true);
  }

  onDelete(materiaId: number): void {
    if (confirm('Tem certeza que deseja excluir esta disciplina?')) {
      this.disciplinaService.deletarDisciplina(materiaId).subscribe({
        next: () => this.loadMaterias(),
        error: (err) => console.error('Erro ao excluir disciplina', err)
      });
    }
  }
}