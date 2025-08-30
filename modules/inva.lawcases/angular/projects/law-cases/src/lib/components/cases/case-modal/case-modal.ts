import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CaseDto } from '../../../../../../dev-app/src/app/proxy/cases/models';
import { LawyerDto, LawyerService } from '../../../../../../dev-app/src/app/proxy/lawyers';

@Component({
  selector: 'lib-case-modal',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './case-modal.html',
  styleUrl: './case-modal.css'
})
export class CaseModal {
 @Input() case: CaseDto = {} as CaseDto;
  @Input() isEditMode: boolean = false;
  @Input() isOpen: boolean = false;
  
  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<CaseDto>();

  caseForm!: FormGroup;
  isSubmitting: boolean = false;
  maxDate = new Date().toISOString().split('T')[0];
  lawyers: LawyerDto[] = [];
  isLoadingLawyers: boolean = false;

  constructor(
    private fb: FormBuilder,
    private lawyerService: LawyerService
  ) {}

  ngOnInit() {
    this.loadLawyers();
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['case'] && this.case) {
      this.initForm();
    }
    
    if (changes['isEditMode']) {
      this.toggleFormState();
    }
  }

  private loadLawyers() {
    this.isLoadingLawyers = true;
    this.lawyerService.getList({ 
      maxResultCount: 100, 
      skipCount: 0,
      sorting: 'name' 
    }).subscribe({
      next: (result) => {
        this.lawyers = result.items;
        this.isLoadingLawyers = false;
      },
      error: (error) => {
        console.error('Error loading lawyers:', error);
        this.isLoadingLawyers = false;
      }
    });
  }

  private initForm() {
    let caseDate = '';
    if (this.case?.year) {
      caseDate = this.formatDateForInput(this.case.year);
    }

    this.caseForm = this.fb.group({
      number: [
        this.case?.number || 0, 
        [Validators.required, Validators.min(1)]
      ],
      litigationDegree: [
        this.case?.litigationDegree || '', 
        [Validators.required]
      ],
      date: [
        caseDate, 
        [Validators.required]
      ],
      finalVerdict: [
        this.case?.finalVerdict || '', 
        [Validators.required]
      ],
      lawyerId: [
        this.case?.lawyerId || null, 
        [Validators.required, Validators.min(1)]
      ]
    });

    this.toggleFormState();
  }

  private toggleFormState() {
    if (this.isEditMode && this.caseForm) {
      this.caseForm.enable();
    } else if (this.caseForm) {
      this.caseForm.disable();
    }
  }

  onClose() {
    this.closed.emit();
  }

  onSave() {
    if (this.caseForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      
      const formValue = this.caseForm.value;
      
      let yearValue = '';
      if (formValue.date) {
        yearValue = this.formatDateForApi(formValue.date);
      }

      const updatedCase: CaseDto = {
        ...this.case,
        number: formValue.number,
        litigationDegree: formValue.litigationDegree,
        finalVerdict: formValue.finalVerdict,
        year: yearValue,
        lawyerId: formValue.lawyerId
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
    Object.keys(this.caseForm.controls).forEach(key => {
      this.caseForm.get(key)?.markAsTouched();
    });
  }

  get number() { return this.caseForm.get('number'); }
  get litigationDegree() { return this.caseForm.get('litigationDegree'); }
  get date() { return this.caseForm.get('date'); }
  get finalVerdict() { return this.caseForm.get('finalVerdict'); }
  get lawyerId() { return this.caseForm.get('lawyerId'); }

  hasError(controlName: string, errorType: string): boolean {
    const control = this.caseForm.get(controlName);
    return control ? control.hasError(errorType) && (control.touched || control.dirty) : false;
  }

  getLawyerName(lawyerId: number): string {
    const lawyer = this.lawyers.find(l => l.id === lawyerId);
    return lawyer ? lawyer.name : 'Unknown Lawyer';
  }
}
