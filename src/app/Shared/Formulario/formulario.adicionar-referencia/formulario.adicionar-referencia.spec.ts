import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopUpAdicionarReferenciaComponent } from './formulario.adicionar-referencia';

describe('FormularioAdicionarReferencia', () => {
  let component: PopUpAdicionarReferenciaComponent;
  let fixture: ComponentFixture<PopUpAdicionarReferenciaComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopUpAdicionarReferenciaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopUpAdicionarReferenciaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
