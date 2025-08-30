import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LawyerModal } from './lawyer-modal';

describe('LawyerModal', () => {
  let component: LawyerModal;
  let fixture: ComponentFixture<LawyerModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LawyerModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LawyerModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
