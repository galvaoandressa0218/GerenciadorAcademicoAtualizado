import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaRecuperarSenha } from './pagina.recuperar-senha';

describe('PaginaRecuperarSenha', () => {
  let component: PaginaRecuperarSenha;
  let fixture: ComponentFixture<PaginaRecuperarSenha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaRecuperarSenha]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginaRecuperarSenha);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
