import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HearingModal } from './hearing-modal';

describe('HearingModal', () => {
  let component: HearingModal;
  let fixture: ComponentFixture<HearingModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HearingModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HearingModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
