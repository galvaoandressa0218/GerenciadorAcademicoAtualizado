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
  @Input() referenciaToEdit?: Referencia | null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Referencia>>();

  private fb = inject(FormBuilder);
  private disciplinaService = inject(DisciplinaService);
  public form: FormGroup;
  public disciplinas = signal<Disciplina[]>([]);
  public isDigital = signal(false); // NOVO SIGNAL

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
      data_acesso: [null], // ADICIONADO AQUI
      programa_id: [null] 
    });
  }

  ngOnInit(): void {
    this.disciplinaService.getDisciplinas().subscribe(data => this.disciplinas.set(data));

    // LÓGICA PARA MONITORAR O TIPO
    this.form.get('tipo')?.valueChanges.subscribe((value: 'FISICO' | 'DIGITAL') => {
        this.isDigital.set(value === 'DIGITAL');
        // Limpa os campos se mudar para FISICO
        if (value === 'FISICO') {
            this.form.patchValue({ url: '', data_acesso: null });
        }
    });

    if (this.referenciaToEdit) {
      this.form.patchValue(this.referenciaToEdit);
      // Inicializa o signal com o valor do objeto editado
      this.isDigital.set(this.referenciaToEdit.tipo === 'DIGITAL'); 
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