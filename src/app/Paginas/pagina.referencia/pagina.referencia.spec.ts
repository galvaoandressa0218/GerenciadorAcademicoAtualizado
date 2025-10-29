import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaReferencia } from './pagina.referencia';

describe('PaginaReferencia', () => {
  let component: PaginaReferencia;
  let fixture: ComponentFixture<PaginaReferencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaReferencia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginaReferencia);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
