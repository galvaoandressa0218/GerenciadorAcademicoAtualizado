// app/Shared/Formulario/formulario.adicionar-referencia/formulario.adicionar-referencia.ts

import { Component, EventEmitter, Output, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Referencia } from '../../../Core/Model/referencia.model';
import { DisciplinaService } from '../../../Services/disciplina.service';
import { Disciplina } from '../../../Core/Model/disciplina.model';

@Component({
  selector: 'app-pop-up-adicionar-referencia',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.adicionar-referencia.html',
  styleUrls: ['./formulario.adicionar-referencia.css']
})
export class PopUpAdicionarReferenciaComponent implements OnInit {
  @Input() referenciaToEdit?: Referencia |
null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Referencia>>();

  private fb = inject(FormBuilder);
  private disciplinaService = inject(DisciplinaService);
  public form: FormGroup;
  public disciplinas = signal<Disciplina[]>([]);

  constructor() {
    this.form = this.fb.group({
      id: [null],
      titulo: ['', Validators.required],
      autor: ['', Validators.required],
      edicao: [''],
      editora: [''],
      ano: [null],
      isbn: [''],
      tipo: ['FISICO', Validators.required],
      categoria: ['BASICA', Validators.required],
      local: [''],
      url: [''],
      programa_id: [null, Validators.required] 
   
   });
  }

  ngOnInit(): void {
    this.disciplinaService.getDisciplinas().subscribe(data => this.disciplinas.set(data));

    if (this.referenciaToEdit) {
      this.form.patchValue(this.referenciaToEdit);
    }
    if (!this.referenciaToEdit) {
        this.form.get('programa_id')?.setValidators(Validators.required);
        this.form.get('programa_id')?.updateValueAndValidity();
    }
  }

  onSave(): void {
    if (this.form.valid) {
      this.save.emit(this.form.value);
    }
  }

  onClose(): void {
    this.close.emit();
  }
}