import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotaoAdicionar } from './botao.adicionar';

describe('BotaoAdicionar', () => {
  let component: BotaoAdicionar;
  let fixture: ComponentFixture<BotaoAdicionar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotaoAdicionar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BotaoAdicionar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
