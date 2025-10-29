import { Component, EventEmitter, Output, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Professor } from '../../../Core/Model/professor.model';

@Component({
  selector: 'app-pop-up-adicionar-professor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.adicionar-professor.html',
  styleUrls: ['./formulario.adicionar-professor.css']
})
export class PopUpAdicionarProfessorComponent implements OnInit {
  @Input() professorToEdit?: Professor | null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Professor>>();

  private fb = inject(FormBuilder);
  public professorForm: FormGroup;

  constructor() {
    // CORREÇÃO: Removendo Validators.min(1) para simplificar e evitar conflitos.
    // Confiamos que o Backend validará o tipo (long) e o valor.
    this.professorForm = this.fb.group({
      id: [null],
      nome_completo: ['', Validators.required],
      escola_vinculada: ['', Validators.required],
      numero_registro: [null, Validators.required], // Apenas Validators.required
      ativo: [true, Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.professorToEdit) {
      this.professorForm.patchValue(this.professorToEdit); 
    }
  }

  onSave(): void {
    if (this.professorForm.valid) {
      // Emitir o valor com as chaves snake_case para o Service
      this.save.emit(this.professorForm.value);
    }
  }

  onClose(): void {
    this.close.emit();
  }
}