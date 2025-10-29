import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { of, switchMap } from 'rxjs';

import { DisciplinaService } from '../../Services/disciplina.service';
import { Disciplina } from '../../Core/Model/disciplina.model';
import { Programa, ProgramaService } from '../../Services/programa.service';
import { FormularioAdicionarProgramaComponent } from '../../Shared/Formulario/formulario.adicionar-programa/formulario.adicionar-programa';

@Component({
  selector: 'app-detalhe-materias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pagina.detalhe-materia.html',
  styleUrls: ['./pagina.detalhe-materia.css']
})
export class DetalheMateriasComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private disciplinaService = inject(DisciplinaService);
  private programaService = inject(ProgramaService);

  public disciplina = signal<Disciplina | null>(null);
  public isLoading = signal(true);
  public error = signal<string | null>(null);

  public isModalVisible = signal(false);
  public modalTitle = signal('');
  public modalContent = signal('');
  private currentSection = signal('');

  public isProgramaModalVisible = signal(false);

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          return this.disciplinaService.getDisciplinaById(Number(id));
        }
        this.error.set('ID da matéria é inválido.');
        this.isLoading.set(false);
        return of(null);
      })
    ).subscribe({
      next: (data: Disciplina | null) => {
        if (data) {
          // ✅ Garante que os campos opcionais existam
          const disciplinaAtualizada: Disciplina = {
            ...data,
            objetivos: (data as any).objetivos || [],
            conteudo: (data as any).conteudo || [],
            metodologia: (data as any).metodologia || [],
            avaliacao: (data as any).avaliacao || []
          };
          this.disciplina.set(disciplinaAtualizada);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Não foi possível carregar os detalhes da disciplina.');
        this.isLoading.set(false);
        console.error(err);
      }
    });
  }

  abrirModal(secao: string, conteudo: string | string[]): void {
    this.modalTitle.set(`Editar ${secao}`);
    this.modalContent.set(Array.isArray(conteudo) ? conteudo.join('\n') : conteudo);
    this.currentSection.set(secao.toLowerCase().replace(' ', '_'));
    this.isModalVisible.set(true);
  }

  fecharModal(): void {
    this.isModalVisible.set(false);
  }

  salvarAlteracoes(): void {
    const sectionToUpdate = this.currentSection();
    const newContent = this.modalContent();

    this.disciplina.update(currentDisciplina => {
      if (!currentDisciplina) return null;

      const updatedDisciplina = { ...currentDisciplina };
      const isArrayField = ['objetivos', 'conteudo', 'metodologia', 'avaliacao'].includes(sectionToUpdate);
      (updatedDisciplina as any)[sectionToUpdate] = isArrayField ? newContent.split('\n') : newContent;

      return updatedDisciplina;
    });

    console.log(`Salvando [${sectionToUpdate}]:`, newContent);
    this.fecharModal();
  }

  adicionarPrograma(): void {
    this.isProgramaModalVisible.set(true);
  }

  closeProgramaModal(): void {
    this.isProgramaModalVisible.set(false);
  }

  handleSavePrograma(programaData: Programa): void {
    this.programaService.create(programaData).subscribe({
      next: (novoPrograma) => {
        console.log('Programa salvo com sucesso:', novoPrograma);
        this.closeProgramaModal();
      },
      error: (err) => {
        console.error('Erro ao salvar programa:', err);
      }
    });
  }
}
