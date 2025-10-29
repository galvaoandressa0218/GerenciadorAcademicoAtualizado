import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BarraPaginas } from './barra.paginas';

describe('BarraPaginas', () => {
  let component: BarraPaginas;
  let fixture: ComponentFixture<BarraPaginas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraPaginas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BarraPaginas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
