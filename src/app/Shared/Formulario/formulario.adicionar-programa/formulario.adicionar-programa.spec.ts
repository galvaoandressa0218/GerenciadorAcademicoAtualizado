import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioAdicionarPrograma } from './formulario.adicionar-programa';

describe('FormularioAdicionarPrograma', () => {
  let component: FormularioAdicionarPrograma;
  let fixture: ComponentFixture<FormularioAdicionarPrograma>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioAdicionarPrograma]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioAdicionarPrograma);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
