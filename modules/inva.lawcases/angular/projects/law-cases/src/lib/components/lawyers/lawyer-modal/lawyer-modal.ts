import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { LawyerDto } from '../../../../../../dev-app/src/app/proxy/lawyers/models';

@Component({
  selector: 'lib-lawyer-modal',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './lawyer-modal.html',
  styleUrl: './lawyer-modal.css'
})
export class LawyerModal {
  @Input() lawyer: LawyerDto = {} as LawyerDto;
  @Input() isEditMode: boolean = false;
  @Input() isOpen: boolean = false;
  
  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<LawyerDto>();

  lawyerForm!: FormGroup;
  isSubmitting: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['lawyer'] && this.lawyer) {
      this.initForm();
    }
    
    if (changes['isEditMode']) {
      this.toggleFormState();
    }
  }

  private initForm() {
    this.lawyerForm = this.fb.group({
      name: [
        this.lawyer?.name || '', 
        [Validators.required, Validators.minLength(2), Validators.maxLength(50)]
      ],
      position: [
        this.lawyer?.position || '', 
        [Validators.required, Validators.maxLength(50)]
      ],
      mobile: [
        this.lawyer?.mobile || '', 
        [Validators.required, Validators.pattern(/^[\d\s\-\+\(\)]{10,15}$/)]
      ],
      address: [
        this.lawyer?.address || '', 
        [Validators.required]
      ]
    });

    this.toggleFormState();
  }

  private toggleFormState() {
    if (this.isEditMode && this.lawyerForm) {
      this.lawyerForm.enable();
    } else if (this.lawyerForm) {
      this.lawyerForm.disable();
    }
  }

  onClose() {
    this.closed.emit();
  }

  onSave() {
    if (this.lawyerForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      
      const updatedLawyer: LawyerDto = {
        ...this.lawyer,
        ...this.lawyerForm.value
      };
      
      this.saved.emit(updatedLawyer);
      
      setTimeout(() => {
        this.isSubmitting = false;
      }, 1000);
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.lawyerForm.controls).forEach(key => {
      this.lawyerForm.get(key)?.markAsTouched();
    });
  }

  get name() { return this.lawyerForm.get('name'); }
  get position() { return this.lawyerForm.get('position'); }
  get mobile() { return this.lawyerForm.get('mobile'); }
  get email() { return this.lawyerForm.get('email'); }

  hasError(controlName: string, errorType: string): boolean {
    const control = this.lawyerForm.get(controlName);
    return control ? control.hasError(errorType) && (control.touched || control.dirty) : false;
  }
}
