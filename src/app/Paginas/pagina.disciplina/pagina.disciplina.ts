import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BotaoAdicionarComponent } from '../../Shared/Botão/botao.adicionar/botao.adicionar';
import { Disciplina } from '../../Core/Model/disciplina.model';
import { DisciplinaService } from '../../Services/disciplina.service';
import { AuthService } from '../../Services/auth.service';
import { PopUpAdicionarDisciplina } from '../../Shared/Formulario/formulario.adicionar-disciplina/formulario.adicionar-disciplina';

@Component({
  selector: 'app-disciplinas',
  standalone: true,
  imports: [
    CommonModule,
    BotaoAdicionarComponent,
    FormularioAdicionarDisciplinaComponent
  ],
  templateUrl: './pagina.disciplina.html',
  styleUrls: ['./pagina.disciplina.css']
})
export class DisciplinasComponent implements OnInit {
disciplinaSelecionada: any;
salvarDisciplina() {
throw new Error('Method not implemented.');
}
  private disciplinaService = inject(DisciplinaService);
  private authService = inject(AuthService);
  
  public disciplines = signal<Disciplina[]>([]);
  public isLoading = signal(true);
  public isModalVisible = signal(false);
  public selectedDisciplina = signal<Disciplina | null>(null);
  public isAdmin = this.authService.isAdmin;

  ngOnInit(): void {
    this.loadDisciplinas();
  }

  loadDisciplinas(): void {
    this.isLoading.set(true);
    this.disciplinaService.getDisciplinas().subscribe({
      next: (data: Disciplina[]) => this.disciplines.set(data),
      error: (err: any) => console.error('Erro ao carregar disciplinas:', err),
      complete: () => this.isLoading.set(false)
    });
  }

  openModalToAdd(): void {
    this.selectedDisciplina.set(null);
    this.isModalVisible.set(true);
  }

  handleCloseModal(): void {
    this.isModalVisible.set(false);
  }
  
  handleEdit(disciplina: Disciplina): void {
    this.selectedDisciplina.set(disciplina);
    this.isModalVisible.set(true);
  }

  handleSaveDiscipline(disciplinaData: Partial<Disciplina>): void {
    const operation = disciplinaData.id
      ? this.disciplinaService.atualizarDisciplina(disciplinaData.id, disciplinaData)
      : this.disciplinaService.criarDisciplina(disciplinaData);

    operation.subscribe({
      next: () => {
        this.handleCloseModal();
        this.loadDisciplinas();
      },
      error: (err) => console.error('Erro ao salvar disciplina:', err)
    });
  }

  handleDelete(id: number | undefined): void {
    if (id === undefined) {
      console.error("ID inválido para exclusão.");
      return;
    }
    if (confirm('Tem certeza que deseja excluir esta disciplina?')) {
      this.disciplinaService.deletarDisciplina(id).subscribe({
        next: () => {
          this.disciplines.update(d => d.filter(disc => disc.id !== id));
        },
        error: (err) => console.error('Erro ao excluir disciplina:', err)
      });
    }
  }

  toggleExpand(discipline: Disciplina): void {
    discipline.expanded = !discipline.expanded;
  }
}