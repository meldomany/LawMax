import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HearingDto } from '../../../../../../dev-app/src/app/proxy/hearings/models';
import { CaseDto, CaseService } from '../../../../../../dev-app/src/app/proxy/cases';

@Component({
  selector: 'lib-hearing-modal',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './hearing-modal.html',
  styleUrl: './hearing-modal.css'
})
export class HearingModal {
 @Input() hearing: HearingDto = {} as HearingDto;
  @Input() isEditMode: boolean = false;
  @Input() isOpen: boolean = false;
  
  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<HearingDto>();

  hearingForm!: FormGroup;
  isSubmitting: boolean = false;
  maxDate = new Date().toISOString().split('T')[0];
  cases: CaseDto[] = [];
  isLoadingCases: boolean = false;

  constructor(
    private fb: FormBuilder,
    private caseService: CaseService
  ) {}

  ngOnInit() {
    this.loadCases();
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['hearing'] && this.hearing) {
      this.initForm();
    }
    
    if (changes['isEditMode']) {
      this.toggleFormState();
    }
  }

  private loadCases() {
    this.isLoadingCases = true;
    this.caseService.getList({ 
      maxResultCount: 100, 
      skipCount: 0,
      sorting: '' 
    }).subscribe({
      next: (result) => {
        this.cases = result.items;
        this.isLoadingCases = false;
      },
      error: (error) => {
        console.error('Error loading cases:', error);
        this.isLoadingCases = false;
      }
    });
  }

  private initForm() {
    let hearingDate = '';
    if (this.hearing?.date) {
      hearingDate = this.formatDateForInput(this.hearing.date);
    }

    this.hearingForm = this.fb.group({
      decision: [
        this.hearing?.decision || '', 
        [Validators.required, Validators.min(1)]
      ],
      date: [
        hearingDate, 
        [Validators.required]
      ],
      caseId: [
        this.hearing?.caseId || null, 
        [Validators.required, Validators.min(1)]
      ]
    });

    this.toggleFormState();
  }

  private toggleFormState() {
    if (this.isEditMode && this.hearingForm) {
      this.hearingForm.enable();
    } else if (this.hearingForm) {
      this.hearingForm.disable();
    }
  }

  onClose() {
    this.closed.emit();
  }

  onSave() {
    if (this.hearingForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      
      const formValue = this.hearingForm.value;
      
      let dateValue = '';
      if (formValue.date) {
        dateValue = this.formatDateForApi(formValue.date);
      }

      const updatedCase: HearingDto = {
        ...this.hearing,
        decision: formValue.decision,
        date: dateValue,
        caseId: formValue.caseId
      };
      
      this.saved.emit(updatedCase);
      
      setTimeout(() => {
        this.isSubmitting = false;
      }, 1000);
    } else {
      this.markFormGroupTouched();
    }
  }

  private formatDateForApi(dateString: string): string {
    return dateString || '';
  }

  private formatDateForInput(dateOnlyString: string): string {
    return dateOnlyString || '';
  }

  private markFormGroupTouched() {
    Object.keys(this.hearingForm.controls).forEach(key => {
      this.hearingForm.get(key)?.markAsTouched();
    });
  }

  get number() { return this.hearingForm.get('number'); }
  get litigationDegree() { return this.hearingForm.get('litigationDegree'); }
  get date() { return this.hearingForm.get('date'); }
  get finalVerdict() { return this.hearingForm.get('finalVerdict'); }
  get lawyerId() { return this.hearingForm.get('lawyerId'); }

  hasError(controlName: string, errorType: string): boolean {
    const control = this.hearingForm.get(controlName);
    return control ? control.hasError(errorType) && (control.touched || control.dirty) : false;
  }

  getCaseName(caseId: number): number {
    const entity = this.cases.find(l => l.id === caseId);
    return entity ? entity.number : 0;
  }
}
