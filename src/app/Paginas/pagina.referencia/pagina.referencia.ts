import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BotaoAdicionarComponent } from '../../Shared/Botão/botao.adicionar/botao.adicionar';
import { PopUpAdicionarReferenciaComponent } from '../../Shared/Formulario/formulario.adicionar-referencia/formulario.adicionar-referencia';
import { Referencia } from '../../Core/Model/referencia.model';
import { ReferenciaService } from '../../Services/referenica.service';
import { AuthService } from '../../Services/auth.service'; 

@Component({
  selector: 'app-referencias-bibliograficas',
  standalone: true,
  imports: [CommonModule, BotaoAdicionarComponent, PopUpAdicionarReferenciaComponent],
  templateUrl: './pagina.referencia.html',
  styleUrls: ['./pagina.referencia.css']
})
export class ReferenciasBibliograficasComponent implements OnInit {
  private referenciaService = inject(ReferenciaService);
  private authService = inject(AuthService); 

  public referencias = signal<Referencia[]>([]);
  public expandedReferenciaId = signal<number | null>(null);
  public isModalVisible = signal(false);
  public selectedReferencia = signal<Referencia | null>(null);
  public isProfessor = this.authService.isProfessor;
  public isAdmin = this.authService.isAdmin; // LINHA ADICIONADA

  ngOnInit(): void {
    this.loadReferencias(); 
  }

  loadReferencias(): void {
    this.referenciaService.getReferencias().subscribe(data => this.referencias.set(data)); 
  }

  toggleExpand(id: number): void {
    this.expandedReferenciaId.update(current => (current === id ? null : id));
  }

  openAddModal(): void {
    this.selectedReferencia.set(null);
    this.isModalVisible.set(true); 
  }
  
  closeAddModal(): void {
    this.isModalVisible.set(false);
  }

  handleEdit(referencia: Referencia): void {
    this.selectedReferencia.set(referencia);
    this.isModalVisible.set(true); 
  }

  handleSaveReferencia(data: Partial<Referencia>): void {
    const operation = data.id
      ?
      this.referenciaService.updateReferencia(data.id, data)
      : this.referenciaService.addReferencia(data);

    operation.subscribe({
      next: () => {
        this.closeAddModal();
        this.loadReferencias();
      },
      error: (err) => console.error('Erro ao salvar referência', err)
    });
  }

  handleDelete(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta referência?')) {
      this.referenciaService.deleteReferencia(id).subscribe({
        next: () => {
          this.referencias.update(r => r.filter(ref => ref.id !== id));
        },
        error: err => console.error('Erro ao excluir referência', err)
      });
    }
  }
}