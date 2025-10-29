import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioAdicionarCursoComponent } from './formulario.adicionar-curso';

describe('FormularioAdicionarCursoComponent', () => {
  let component: FormularioAdicionarCursoComponent;
  let fixture: ComponentFixture<FormularioAdicionarCursoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioAdicionarCursoComponent] 
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioAdicionarCursoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
