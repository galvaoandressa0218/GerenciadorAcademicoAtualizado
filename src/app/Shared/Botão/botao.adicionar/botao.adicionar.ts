import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Disciplina } from '../../../Core/Model/disciplina.model';

@Component({
  selector: 'app-botao-adicionar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './botao.adicionar.html',
  styleUrls: ['./botao.adicionar.css']
})
export class BotaoAdicionarComponent {
  @Input() textoBotao: string = 'Ação';
  @Input() disabled: boolean = false;
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disciplinaToEdit: any;
  @Output() clickEvent = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Disciplina>>();
  handleClick() {
    if (!this.disabled) this.clickEvent.emit();
  }
}
