import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaMateriaCadastrada } from './pagina.materia-cadastrada';

describe('PaginaMateriaCadastrada', () => {
  let component: PaginaMateriaCadastrada;
  let fixture: ComponentFixture<PaginaMateriaCadastrada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaMateriaCadastrada]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginaMateriaCadastrada);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
