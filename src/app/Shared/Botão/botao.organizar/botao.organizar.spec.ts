import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotaoOrganizar } from './botao.organizar';

describe('BotaoOrganizar', () => {
  let component: BotaoOrganizar;
  let fixture: ComponentFixture<BotaoOrganizar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotaoOrganizar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BotaoOrganizar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
