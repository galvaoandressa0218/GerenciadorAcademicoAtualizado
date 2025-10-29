import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaDisciplina } from './pagina.disciplina';

describe('PaginaDisciplina', () => {
  let component: PaginaDisciplina;
  let fixture: ComponentFixture<PaginaDisciplina>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaDisciplina]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginaDisciplina);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
