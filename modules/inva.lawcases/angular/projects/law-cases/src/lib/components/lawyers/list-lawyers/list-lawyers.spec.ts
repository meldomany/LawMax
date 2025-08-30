import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListLawyers } from './list-lawyers';

describe('ListLawyers', () => {
  let component: ListLawyers;
  let fixture: ComponentFixture<ListLawyers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListLawyers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListLawyers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
