import { Component, OnInit, inject, signal, Pipe, PipeTransform } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { of, switchMap, Observable } from 'rxjs';
import { DisciplinaService } from '../../Services/disciplina.service';
import { Disciplina } from '../../Core/Model/disciplina.model';
import { Programa, ProgramaService } from '../../Services/programa.service';
import { FormularioAdicionarProgramaComponent } from '../../Shared/Formulario/formulario.adicionar-programa/formulario.adicionar-programa';
import { FormularioAdicionarDisciplinaComponent } from '../../Shared/Formulario/formulario.adicionar-disciplina/formulario.adicionar-disciplina'; 
import { ReferenciaService } from '../../Services/referenica.service'; // NOVO IMPORT
import { Referencia } from '../../Core/Model/referencia.model'; // NOVO IMPORT

@Pipe({ name: 'nl2br', standalone: true })
export class Nl2BrPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';
    return value.replace(/\n/g, '<br />');
  }
}

@Component({
  selector: 'app-detalhe-materias',
  standalone: true,
  imports: [CommonModule, FormsModule, FormularioAdicionarProgramaComponent, FormularioAdicionarDisciplinaComponent, Nl2BrPipe],
  templateUrl: './pagina.detalhe-materia.html',
  styleUrls: ['./pagina.detalhe-materia.css']
})
export class DetalheMateriasComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private disciplinaService = inject(DisciplinaService);
  private programaService = inject(ProgramaService);
  private referenciaService = inject(ReferenciaService); // INJETADO

  public disciplina = signal<Disciplina | null>(null);
  public programa = signal<Programa | null>(null);
  public referencias = signal<Referencia[]>([]); // SINAL PARA REFERÊNCIAS
  public refValidationStatus = signal<string | null>(null); // SINAL PARA VALIDAÇÃO
  public isLoading = signal(true);
  public error = signal<string | null>(null);
  
  public isModalVisible = signal(false);
  public modalTitle = signal('');
  public modalContent = signal('');
  private currentSection = signal('');

  public isProgramaModalVisible = signal(false);
  public isDisciplinaModalVisible = signal(false);

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados(): void {
    this.isLoading.set(true);
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          return this.disciplinaService.getDisciplinaById(Number(id)) as Observable<any>;
        }
        this.error.set('ID da matéria é inválido.');
        this.isLoading.set(false);
        return of(null);
      })
    ).subscribe({
      next: (data: any) => {
        if (data) {
          this.disciplina.set(data);
          
          if (data.programa_id) {
            this.programaService.getById(data.programa_id).subscribe({
              next: (progData: any) => { 
                this.programa.set(progData);
                // CHAMA A LÓGICA DE VALIDAÇÃO APÓS CARREGAR O PROGRAMA
                this.carregarReferencias(progData.id); 
              },
              error: (err: any) => { 
                console.error('Erro ao carregar o programa:', err);
                this.programa.set(null); 
              }
            });
          } else {
            this.programa.set(null); 
          }
        }
        this.isLoading.set(false);
      },
      error: (err: any) => {
        this.error.set('Não foi possível carregar os detalhes da disciplina.');
        this.isLoading.set(false);
        console.error(err);
      }
    });
  }

  // --- LÓGICA DE VALIDAÇÃO ADICIONADA ---
  carregarReferencias(programaId: number): void {
    // Busca TODAS as referências e filtra pelo programaId
    this.referenciaService.getReferencias().subscribe(refs => {
      const programRefs = refs.filter(r => r.programa_id === programaId);
      this.referencias.set(programRefs);
      this.checkReferenceCount(programRefs); // Roda a validação
    });
  }

  checkReferenceCount(references: Referencia[]): void {
    // 3 básicas e 5 complementares
    const basicCount = references.filter(r => r.categoria === 'BASICA').length;
    const complementaryCount = references.filter(r => r.categoria === 'COMPLEMENTAR').length;

    let statusMessage = '';

    if (basicCount < 3) {
        statusMessage += `Faltam ${3 - basicCount} Referência(s) Básica(s). `;
    }
    if (complementaryCount < 5) {
        statusMessage += `Faltam ${5 - complementaryCount} Referência(s) Complementar(es).`;
    }

    if (statusMessage) {
        this.refValidationStatus.set('🔴 ' + statusMessage.trim());
    } else {
        this.refValidationStatus.set('✅ Requisitos de Referência Atendidos.');
    }
  }
  // --- FIM DA LÓGICA DE VALIDAÇÃO ---


  abrirModal(secao: string, conteudo: string | string[]): void {
    this.modalTitle.set(`Editar ${secao.replace('_', ' ')}`);
    this.currentSection.set(secao); 
    this.modalContent.set(Array.isArray(conteudo) ? conteudo.join('\n') : conteudo);
    this.isModalVisible.set(true);
  }

  fecharModal(): void {
    this.isModalVisible.set(false);
  }

  salvarAlteracoes(): void {
    const programaAtual = this.programa();
    const disciplinaAtual = this.disciplina();
    
    if (!disciplinaAtual) {
        alert("Erro: Disciplina não carregada.");
        return;
    }

    const sectionToUpdate = this.currentSection();
    const newContent = this.modalContent();

    if (programaAtual && programaAtual.id) {
        // LÓGICA DE ATUALIZAÇÃO (UPDATE)
        const updatedPrograma: Programa = { 
            ...programaAtual,
            [sectionToUpdate]: newContent 
        };

        this.programaService.update(programaAtual.id, updatedPrograma).subscribe({
            next: (programaSalvo) => {
                this.programa.set(programaSalvo);
                this.fecharModal();
            },
            error: (err) => console.error("Erro ao ATUALIZAR programa:", err)
        });

    } else {
        // LÓGICA DE CRIAÇÃO (CREATE)
        const novoProgramaPayload: Programa = {
            idDisciplina: disciplinaAtual.id_disciplina, 
            ementa: '',
            objetivos: '',
            conteudo_programatico: '',
            metodologia: '',
            sistema_avaliacao: '',
            ativo: true,
            [sectionToUpdate]: newContent 
        };

        this.handleSavePrograma(novoProgramaPayload); 
        this.fecharModal();
    }
  }

  toggleStatusPrograma(): void {
    const prog = this.programa();
    if (!prog || !prog.id) return;

    const novoStatus = !prog.ativo;
    const updatePayload: Programa = { ...prog, ativo: novoStatus };
    
    this.programaService.update(prog.id, updatePayload).subscribe({
      next: (programaAtualizado) => {
        this.programa.set(programaAtualizado);
      },
      error: (err) => console.error("Erro ao alterar status do programa:", err)
    });
  }

  adicionarPrograma(): void {
    this.isProgramaModalVisible.set(true);
  }

  closeProgramaModal(): void {
    this.isProgramaModalVisible.set(false);
  }

  handleSavePrograma(programaData: Programa): void {
    const disciplinaAtual = this.disciplina();
    if (!disciplinaAtual) {
      console.error('Erro: Não é possível salvar um programa sem uma disciplina carregada.');
      return;
    }

    this.programaService.create(programaData).pipe(
      switchMap((novoPrograma) => {
        this.programa.set(novoPrograma);
        return this.disciplinaService.atualizarDisciplina(disciplinaAtual.id_disciplina, { 
          programa_id: novoPrograma.id 
        });
      })
    ).subscribe({
      next: () => {
        this.closeProgramaModal();
        this.carregarDados(); 
      },
      error: (err) => {
        console.error('Erro na operação de salvar programa:', err);
        alert('Falha ao salvar. Verifique o console.');
      }
    });
  }

  openDisciplinaEditModal(): void {
    this.isDisciplinaModalVisible.set(true);
  }

  closeDisciplinaEditModal(): void {
    this.isDisciplinaModalVisible.set(false);
  }

  handleSaveDisciplina(disciplinaData: Partial<Disciplina>): void {
    const disc = this.disciplina();
    if (!disc || !disc.id_disciplina) return;

    this.disciplinaService.atualizarDisciplina(disc.id_disciplina, disciplinaData).subscribe({
      next: () => {
        this.closeDisciplinaEditModal();
        this.carregarDados(); 
      },
      error: (err) => console.error("Erro ao atualizar disciplina:", err)
    });
  }
}