import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PalabraAhorcado } from './palabra-ahorcado';

describe('PalabraAhorcado', () => {
  let component: PalabraAhorcado;
  let fixture: ComponentFixture<PalabraAhorcado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalabraAhorcado]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PalabraAhorcado);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
