import { Component, EventEmitter, Output, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Disciplina } from '../../../Core/Model/disciplina.model';

@Component({
  selector: 'app-pop-up-adicionar-materia', // Mantendo o seletor antigo por enquanto, pode ser alterado depois se quiser
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.adicionar-disciplina.html', 
  styleUrls: ['./formulario.adicionar-disciplina.css'] 
})
// RENOMEADO AQUI
export class FormularioAdicionarDisciplinaComponent implements OnInit { 
  @Input() disciplinaToEdit?: Disciplina | null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Disciplina>>();

  private fb = inject(FormBuilder);
  public disciplinaForm!: FormGroup; 

  constructor() {
    this.disciplinaForm = this.fb.group({
      id_disciplina: [null],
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
    if (this.disciplinaToEdit) {
       const initialData = {
         ...this.disciplinaToEdit,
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