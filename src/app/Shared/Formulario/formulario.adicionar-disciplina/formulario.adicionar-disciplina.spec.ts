import { ComponentFixture, TestBed } from '@angular/core/testing';

// VVV CORRIGIDO AQUI VVV
import { FormularioAdicionarDisciplinaComponent } from './formulario.adicionar-disciplina';

// VVV CORRIGIDO AQUI VVV
describe('FormularioAdicionarDisciplinaComponent', () => {
  let component: FormularioAdicionarDisciplinaComponent; // 
  let fixture: ComponentFixture<FormularioAdicionarDisciplinaComponent>; // 

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioAdicionarDisciplinaComponent] // 
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioAdicionarDisciplinaComponent); // 
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
