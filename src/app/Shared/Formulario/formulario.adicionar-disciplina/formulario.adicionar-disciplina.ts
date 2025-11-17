import { Component, EventEmitter, Output, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Disciplina } from '../../../Core/Model/disciplina.model';
import { ProgramaService, Programa } from '../../../Services/programa.service';

@Component({
  selector: 'app-formulario-adicionar-disciplina', 
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.adicionar-disciplina.html', 
  styleUrls: ['./formulario.adicionar-disciplina.css'] 
})
export class FormularioAdicionarDisciplinaComponent implements OnInit { 
  @Input() disciplinaToEdit?: Disciplina | null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Disciplina>>();

  private fb = inject(FormBuilder);
  private programaService = inject(ProgramaService);
  public disciplinaForm: FormGroup; // Declaração
  public programas = signal<Programa[]>([]);

  // CORREÇÃO: A inicialização DEVE estar no construtor.
  constructor() {
    this.disciplinaForm = this.fb.group({
      id_disciplina: [null],
      nome: ['', Validators.required],
      descricao: ['', Validators.required], 
      sigla: ['', Validators.required],
      carga_horaria: [null, [Validators.required, Validators.min(1)]],
      tipo: ['PRESENCIAL', Validators.required],
      classificacao: ['TEORICA', Validators.required],
      ativo: [true],
      programa_id: [null] 
    });
  }

  ngOnInit(): void {
    // ngOnInit é SÓ para carregar dados e preencher o formulário
    this.programaService.getAll().subscribe(data => this.programas.set(data));

    if (this.disciplinaToEdit) {
       const initialData = {
         ...this.disciplinaToEdit,
         nome: this.disciplinaToEdit.nome || '',
         descricao: this.disciplinaToEdit.descricao || '', 
         sigla: this.disciplinaToEdit.sigla || '', 
       };
      this.disciplinaForm.patchValue(initialData);
    }
  }

  onSave(): void {
    if (this.disciplinaForm.valid) {
      this.save.emit(this.disciplinaForm.value);
    } else {
      this.disciplinaForm.markAllAsTouched();
      console.error("Formulário inválido", this.disciplinaForm.errors);
    }
  }

  onClose(): void {
    this.close.emit();
  }
}