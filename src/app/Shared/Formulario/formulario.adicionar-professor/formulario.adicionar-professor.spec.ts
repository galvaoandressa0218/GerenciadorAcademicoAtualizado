import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioAdicionarProfessor } from './formulario.adicionar-professor';

describe('FormularioAdicionarProfessor', () => {
  let component: FormularioAdicionarProfessor;
  let fixture: ComponentFixture<FormularioAdicionarProfessor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioAdicionarProfessor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioAdicionarProfessor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
