import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Curso } from '../../../Core/Model/cursos.model';
@Component({
  selector: 'formulario.adicionar-curso',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.adicionar-curso.html',
  styleUrls: ['./formulario.adicionar-curso.css']
})
export class FormularioAdicionarCursoComponent {
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Omit<Curso, 'id'>>();

  private fb = inject(FormBuilder);
  public cursoForm: FormGroup;

  constructor() {
    this.cursoForm = this.fb.group({
      nome: ['', Validators.required],
      turno: ['', Validators.required],
      campus: ['', Validators.required],
      habilitacao: ['', Validators.required],
      ch: [null, [Validators.required, Validators.min(1)]]
    });
  }

  onSave(): void {
    if (this.cursoForm.valid) {
      this.save.emit(this.cursoForm.value);
    }
  }

  onClose(): void {
    this.close.emit();
  }
}