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
  imports: [CommonModule, FormsModule, FormularioAdicionarProgramaComponent],
  templateUrl: './pagina.detalhe-materia.html',
  styleUrls: ['./pagina.detalhe-materia.css']
})
export class DetalheMateriasComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private disciplinaService = inject(DisciplinaService);
  private programaService = inject(ProgramaService);

  public disciplina = signal<Disciplina | null>(null);
  public programa = signal<Programa | null>(null);
  public isLoading = signal(true);
  public error = signal<string | null>(null);

  public isModalVisible = signal(false);
  public modalTitle = signal('');
  public modalContent = signal<string>('');
  private currentSection = signal('');

  public isProgramaModalVisible = signal(false);

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (!id) {
          this.error.set('ID da matéria é inválido.');
          this.isLoading.set(false);
          return of(null);
        }
        this.isLoading.set(true);
        return this.disciplinaService.getDisciplinaById(Number(id));
      }),
      switchMap(disciplina => {
        if (!disciplina) {
          this.isLoading.set(false);
          this.error.set('Disciplina não encontrada.');
          return of(null);
        }
        this.disciplina.set(disciplina);

        if (disciplina.programa_id) {
          return this.programaService.getById(disciplina.programa_id);
        } else {
          this.isLoading.set(false);
          return of(null);
        }
      })
    ).subscribe({
      next: (programaData) => {
        if (programaData) {
          this.programa.set(programaData);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Não foi possível carregar os detalhes da disciplina ou do programa.');
        this.isLoading.set(false);
        console.error(err);
      }
    });
  }

  abrirModal(secao: string, conteudo: string | string[] | undefined): void {
    console.log("Abrindo modal para seção:", secao); // Log para depuração
    this.modalTitle.set(`Editar ${secao}`);
    const conteudoString = Array.isArray(conteudo) ? conteudo.join('\n') : (conteudo || '');
    this.modalContent.set(conteudoString);
    const normalizedSection = secao.toLowerCase().replace(/ /g, '_').replace('ç', 'c').replace('ã', 'a');
    this.currentSection.set(normalizedSection);
    this.isModalVisible.set(true);
  }

  fecharModal(): void {
    this.isModalVisible.set(false);
  }

  salvarAlteracoes(): void {
    const sectionToUpdate = this.currentSection();
    const newContent = this.modalContent();
    const programaAtual = this.programa();

    if (!programaAtual || !programaAtual.id) {
      console.error("Tentando salvar alterações sem um programa carregado ou sem ID.");
      return;
    }

    const updatedPrograma: Partial<Programa> = {
      [sectionToUpdate]: newContent
    };

    this.programaService.update(programaAtual.id, updatedPrograma).subscribe({
      next: (programaSalvo) => {
        this.programa.set(programaSalvo);
        console.log(`Salvando [${sectionToUpdate}]:`, newContent);
        this.fecharModal();
      },
      error: (err) => {
        console.error(`Erro ao salvar ${sectionToUpdate}:`, err);
      }
    });
  }

  adicionarPrograma(): void {
    this.isProgramaModalVisible.set(true);
  }

  closeProgramaModal(): void {
    this.isProgramaModalVisible.set(false);
  }

  handleSavePrograma(programaData: Omit<Programa, 'id' | 'ativo' | 'disciplina_ids' | 'professores_ids' | 'referencia_ids'>): void {
    const disciplinaAtual = this.disciplina();
    if (!disciplinaAtual) {
      console.error("Disciplina não carregada ao tentar salvar programa.");
      return;
    }

    this.programaService.create(programaData).pipe(
      switchMap(novoPrograma => {
        console.log('Programa salvo com sucesso:', novoPrograma);
        this.programa.set(novoPrograma);

        const disciplinaUpdate: Partial<Disciplina> = {
          programa_id: novoPrograma.id
        };

        return this.disciplinaService.atualizarDisciplina(disciplinaAtual.id_disciplina, disciplinaUpdate);
      })
    ).subscribe({
      next: (disciplinaAtualizada) => {
        console.log('Disciplina atualizada com o novo programa_id:', disciplinaAtualizada);
        this.disciplina.set(disciplinaAtualizada);
        this.closeProgramaModal();
      },
      error: (err) => {
        console.error('Erro ao salvar programa ou atualizar disciplina:', err);
      }
    });
  }
}