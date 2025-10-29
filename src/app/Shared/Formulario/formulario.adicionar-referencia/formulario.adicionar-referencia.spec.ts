import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioAdicionarReferencia } from './formulario.adicionar-referencia';

describe('FormularioAdicionarReferencia', () => {
  let component: FormularioAdicionarReferencia;
  let fixture: ComponentFixture<FormularioAdicionarReferencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioAdicionarReferencia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioAdicionarReferencia);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
