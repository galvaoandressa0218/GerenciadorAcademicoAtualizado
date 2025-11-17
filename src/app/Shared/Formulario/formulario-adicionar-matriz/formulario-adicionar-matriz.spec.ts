import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioAdicionarMatriz } from './formulario-adicionar-matriz';

describe('FormularioAdicionarMatriz', () => {
  let component: FormularioAdicionarMatriz;
  let fixture: ComponentFixture<FormularioAdicionarMatriz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioAdicionarMatriz]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioAdicionarMatriz);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
