import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioAdicionarProgramaComponent } from './formulario.adicionar-programa';

describe('FormularioAdicionarPrograma', () => {
  let component: FormularioAdicionarProgramaComponent;
  let fixture: ComponentFixture<FormularioAdicionarProgramaComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioAdicionarProgramaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioAdicionarProgramaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
