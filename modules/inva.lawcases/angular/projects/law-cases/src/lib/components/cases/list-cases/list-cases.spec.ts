import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCases } from './list-cases';

describe('ListCases', () => {
  let component: ListCases;
  let fixture: ComponentFixture<ListCases>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListCases]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCases);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
