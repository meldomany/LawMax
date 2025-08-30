import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListHearing } from './list-hearing';

describe('ListHearing', () => {
  let component: ListHearing;
  let fixture: ComponentFixture<ListHearing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListHearing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListHearing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
