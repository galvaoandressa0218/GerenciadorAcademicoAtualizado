import { Component, EventEmitter, Output, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProgramaService, Programa } from '../../../Services/programa.service';
import { ProfessorService } from '../../../Services/professor.service';
import { Professor } from '../../../Core/Model/professor.model';

@Component({
  selector: 'app-formulario-adicionar-programa',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.adicionar-programa.html',
  styleUrls: ['./formulario.adicionar-programa.css']
})
export class FormularioAdicionarProgramaComponent implements OnInit {
  @Input() idDisciplina!: number; // O ID da disciplina já é recebido aqui
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Programa>();

  private fb = inject(FormBuilder);
  private professorService = inject(ProfessorService); 
  public programaForm: FormGroup;
  public listaProfessores = signal<Professor[]>([]); 

  constructor() {
    this.programaForm = this.fb.group({
      // CORREÇÃO: idDisciplina foi removido daqui
      ementa: [''], 
      objetivos: [''], 
      conteudo_programatico: [''], 
      metodologia: [''], 
      sistema_avaliacao: [''], 
      ativo: [true],
      professores_ids: [[]] 
    });
  }

  ngOnInit(): void {
    // O 'if' que definia o idDisciplina no form foi removido.
    this.professorService.getProfessores().subscribe(data => {
      this.listaProfessores.set(data);
    });
  }

  onSave(): void {
    if (this.programaForm.valid) {
      // Agora o 'value' não contém mais o idDisciplina,
      // que é o formato que o DTO do backend espera.
      this.save.emit(this.programaForm.value);
    }
  }

  onClose(): void {
    this.close.emit();
  }
}