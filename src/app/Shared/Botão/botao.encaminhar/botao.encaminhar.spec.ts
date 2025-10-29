import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotaoEncaminhar } from './botao.encaminhar';

describe('BotaoEncaminhar', () => {
  let component: BotaoEncaminhar;
  let fixture: ComponentFixture<BotaoEncaminhar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotaoEncaminhar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BotaoEncaminhar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
