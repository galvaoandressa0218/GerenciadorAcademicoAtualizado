import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatrizCurricularCreateDTO } from '../../../Services/matriz.service';

@Component({
  selector: 'app-formulario-adicionar-matriz',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario-adicionar-matriz.html',
  styleUrls: ['./formulario-adicionar-matriz.css']
})
export class FormularioAdicionarMatrizComponent {
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<MatrizCurricularCreateDTO>();

  private fb = inject(FormBuilder);
  public matrizForm: FormGroup;

  constructor() {
    this.matrizForm = this.fb.group({
      nome_matriz: ['', Validators.required],
      turno: ['', Validators.required],
      campus: ['', Validators.required],
      habilitacao: ['', Validators.required],
      horas_complementares: [0, [Validators.required, Validators.min(0)]],
      horas_obrigatorias: [0, [Validators.required, Validators.min(0)]],
      horas_eletivas: [0, [Validators.required, Validators.min(0)]],
      horas_tcc: [0, [Validators.required, Validators.min(0)]]
    });
  }

  onSave(): void {
    if (this.matrizForm.valid) {
      this.save.emit(this.matrizForm.value);
    } else {
      this.matrizForm.markAllAsTouched();
    }
  }

  onClose(): void {
    this.close.emit();
  }
}