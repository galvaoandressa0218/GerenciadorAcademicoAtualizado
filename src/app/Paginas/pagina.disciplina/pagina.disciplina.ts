// src/app/Paginas/pagina.disciplina/pagina.disciplina.ts

import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// Importa o botão
import { BotaoAdicionarComponent } from '../../Shared/Botão/botao.adicionar/botao.adicionar';
import { Disciplina } from '../../Core/Model/disciplina.model';
import { DisciplinaService } from '../../Services/disciplina.service';
import { AuthService } from '../../Services/auth.service';
// Importa o formulário/modal com o nome CORRETO
import { FormularioAdicionarDisciplinaComponent } from '../../Shared/Formulario/formulario.adicionar-disciplina/formulario.adicionar-disciplina';

@Component({
  selector: 'app-disciplinas',
  standalone: true,
  // VERIFIQUE ESTE ARRAY: Contém CommonModule, o Botão e o Formulário
  imports: [
    CommonModule,
    BotaoAdicionarComponent,
    FormularioAdicionarDisciplinaComponent // <- O nome deve estar correto aqui
  ],
  templateUrl: './pagina.disciplina.html',
  styleUrls: ['./pagina.disciplina.css']
})
export class DisciplinasComponent implements OnInit {
  // ... resto do componente ...
  disciplinaSelecionada: any;
  salvarDisciplina() {
    console.warn('Função salvarDisciplina() chamada mas não implementada.');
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
    const operation = disciplinaData.id_disciplina
      ? this.disciplinaService.atualizarDisciplina(disciplinaData.id_disciplina, disciplinaData)
      : this.disciplinaService.criarDisciplina(disciplinaData);

    operation.subscribe({
      next: () => {
        this.handleCloseModal();
        this.loadDisciplinas();
      },
      error: (err) => console.error('Erro ao salvar disciplina:', err)
    });
  }

   handleDelete(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta disciplina?')) {
      this.disciplinaService.deletarDisciplina(id).subscribe({
        next: () => {
          this.disciplines.update(d => d.filter(disc => disc.id_disciplina !== id));
        },
        error: (err) => console.error('Erro ao excluir disciplina:', err)
      });
    }
  }

  toggleExpand(discipline: Disciplina): void {
    discipline.expanded = !discipline.expanded;
  }
}