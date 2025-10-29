import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../Services/auth.service';
import { ProfessorService } from '../../Services/professor.service';
import { Professor } from '../../Core/Model/professor.model';
import { BotaoAdicionarComponent } from '../../Shared/Botão/botao.adicionar/botao.adicionar';
import { PopUpAdicionarProfessorComponent } from '../../Shared/Formulario/formulario.adicionar-professor/formulario.adicionar-professor';

@Component({
  selector: 'app-professores',
  standalone: true,
  imports: [
    CommonModule,
    BotaoAdicionarComponent,
    PopUpAdicionarProfessorComponent 
  ],
  templateUrl: './pagina.professor.html',
  styleUrls: ['./pagina.professor.css']
})
export class ProfessoresComponent implements OnInit {
  private authService = inject(AuthService);
  private professorService = inject(ProfessorService);

  public isAdmin = this.authService.isAdmin;
  public professors = signal<Professor[]>([]);
  public isLoading = signal(true);
  public isModalVisible = signal(false);
  public selectedProfessor = signal<Professor | null>(null);

  ngOnInit(): void {
    this.loadProfessors();
  }

  loadProfessors(): void {
    this.isLoading.set(true);
    this.professorService.getProfessores().subscribe({
      next: (data) => this.professors.set(data),
      error: (err) => console.error('Erro ao carregar professores:', err),
      complete: () => this.isLoading.set(false)
    });
  }

  openModalToAdd(): void {
    this.selectedProfessor.set(null);
    this.isModalVisible.set(true);
  }

  handleCloseModal(): void {
    this.isModalVisible.set(false);
  }
  
  handleEdit(professor: Professor): void {
    this.selectedProfessor.set(professor);
    this.isModalVisible.set(true);
  }

  // CORREÇÃO PRINCIPAL (Erro 400 Bad Request)
  handleSaveProfessor(professorData: Partial<Professor>): void {
    
    // 1. Limpeza de campos de texto
    const nome = professorData.nome_completo?.trim() || '';
    const escola = professorData.escola_vinculada?.trim() || '';
    
    // 2. Tratamento de numero_registro (Conversão para número)
    const registroValue = professorData.numero_registro;
    let registro: number | null = null;
    
    if (registroValue !== undefined && registroValue !== null) {
      const registroString = String(registroValue);
      if (registroString.trim() !== '') {
        registro = Number(registroString);
      }
    }

    // 3. Validação (Garante que os campos obrigatórios do DTO do Backend estão presentes)
    if (!nome || !escola || registro === null) {
      alert('Falha ao salvar. Nome, Instituição e Registro são obrigatórios e o registro deve ser um número.');
      return;
    }

    // Se for uma ATUALIZAÇÃO (PATCH), enviamos o objeto parcial
    if (professorData.id) {
      const dataToUpdate = { ...professorData }; // Envia o objeto como está para o PATCH
      // O 'ativo' (Status) é enviado aqui na atualização.

      this.professorService.atualizarProfessor(professorData.id, dataToUpdate).subscribe({
        next: () => {
          this.handleCloseModal();
          this.loadProfessors();
        },
        error: (err) => this.handleApiError(err)
      });
    } 
    // Se for uma CRIAÇÃO (POST)
    else {
      // 4. Criamos um DTO limpo que corresponde EXATAMENTE ao ProfessorCreateDTO do Backend
      // (Note que 'ativo' é excluído aqui, pois o Backend define o padrão)
      const dtoParaCriar = {
        nome_completo: nome,
        escola_vinculada: escola,
        numero_registro: registro
      };

      this.professorService.criarProfessor(dtoParaCriar).subscribe({
        next: () => {
          this.handleCloseModal();
          this.loadProfessors();
        },
        error: (err) => this.handleApiError(err)
      });
    }
  }

  private handleApiError(err: any): void {
    console.error('Erro ao salvar professor (POST):', err);
    alert('Falha ao salvar professor. Verifique se o Registro é um número válido, se é único e se todos os campos obrigatórios foram preenchidos.');
  }

  handleDelete(id: number): void {
    if (confirm('Tem certeza que deseja excluir este professor?')) {
      this.professorService.deletarProfessor(id).subscribe({
        next: () => {
          this.professors.update(p => p.filter(prof => prof.id !== id));
        },
        error: (err) => console.error('Erro ao excluir professor:', err)
      });
    }
  }
}
