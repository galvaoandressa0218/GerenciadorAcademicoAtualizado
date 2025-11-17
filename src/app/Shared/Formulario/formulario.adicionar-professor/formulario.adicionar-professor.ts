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
    // CORRIGIDO: FormGroup usa snake_case
    this.professorForm = this.fb.group({
      id: [null],
      nome_completo: ['', Validators.required],
      email: [''], 
      senha: [''], 
      escola_vinculada: ['', Validators.required],
      numero_registro: ['', Validators.required],
      ativo: [true, Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.professorToEdit) {
      // CORRIGIDO: Mapeia o modelo (camelCase) para o formulário (snake_case)
      this.professorForm.patchValue({
        id: this.professorToEdit.id,
        nome_completo: this.professorToEdit.nomeCompleto,
        email: (this.professorToEdit as any).email || '',
        escola_vinculada: this.professorToEdit.escolaVinculada,
        numero_registro: this.professorToEdit.numeroRegistro,
        ativo: this.professorToEdit.ativo
      });

      this.professorForm.get('email')?.disable(); 
      this.professorForm.get('senha')?.clearValidators();
    } else {
      this.professorForm.get('email')?.setValidators([Validators.required, Validators.email]);
      this.professorForm.get('senha')?.setValidators([Validators.required]);
    }
    this.professorForm.updateValueAndValidity();
  }

  onSave(): void {
    if (this.professorForm.valid) {
      const isEditing = !!this.professorToEdit;
      if (isEditing) {
        this.professorForm.get('email')?.enable();
      }
      
      this.save.emit(this.professorForm.value);
      
      if (isEditing) {
        this.professorForm.get('email')?.disable();
      }
    }
  }

  onClose(): void {
    this.close.emit();
  }
}