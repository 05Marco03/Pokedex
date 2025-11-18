import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypePill } from './type-pill';

describe('TypePill', () => {
  let component: TypePill;
  let fixture: ComponentFixture<TypePill>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypePill]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypePill);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
