import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecladoAhorcado } from './teclado-ahorcado';

describe('TecladoAhorcado', () => {
  let component: TecladoAhorcado;
  let fixture: ComponentFixture<TecladoAhorcado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecladoAhorcado]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecladoAhorcado);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
