import { PagedAndSortedResultRequestDto } from '@abp/ng.core';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CreateCaseDto, CaseDto, UpdateCaseDto } from '../../../../../../dev-app/src/app/proxy/cases/models';
import { CaseService } from '../../../../../../dev-app/src/app/proxy/cases';
import { CaseModal } from '../case-modal/case-modal';

@Component({
  selector: 'lib-list-cases',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, CaseModal],
  templateUrl: './list-cases.html',
  styleUrl: './list-cases.css'
})
export class ListCases {
cases: CaseDto[] = [];
  totalCount: number = 0;
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 0;
  isLoading: boolean = false;
  
  selectedCase: CaseDto = {} as CaseDto;
  isModalOpen: boolean = false;
  isEditMode: boolean = false;
  isCreateMode: boolean = false;
  isDeleting: boolean = false;

  request: PagedAndSortedResultRequestDto = {
    maxResultCount: this.pageSize,
    skipCount: 0,
    sorting: ''
  };

  Math = Math;

  constructor(private caseService: CaseService) {}

  ngOnInit() {
    this.loadCases();
  }

  loadCases() {
    this.isLoading = true;
    this.request.skipCount = (this.currentPage - 1) * this.pageSize;
    this.request.maxResultCount = this.pageSize;

    this.caseService.getList(this.request).subscribe({
      next: (result) => {
        this.cases = result.items;
        this.totalCount = result.totalCount;
        this.totalPages = Math.ceil(this.totalCount / this.pageSize);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading cases:', error);
        this.isLoading = false;
      }
    });
  }

  onAddCase() {
    this.isCreateMode = true;
    this.isEditMode = true;
    this.isModalOpen = true;
  }

  onViewCase(entity: CaseDto) {
    this.selectedCase = { ...entity };
    this.isCreateMode = false;
    this.isEditMode = false;
    this.isModalOpen = true;
  }

  onEditCase(entity: CaseDto) {
    this.selectedCase = { ...entity };
    this.isCreateMode = false;
    this.isEditMode = true;
    this.isModalOpen = true;
  }

  onDeleteCase(entity: CaseDto) {
    if (confirm(`Are you sure you want to delete ${entity.number}? This action cannot be undone.`)) {
      this.isDeleting = true;
      this.caseService.delete(entity.id).subscribe({
        next: () => {
          this.loadCases();
          this.isDeleting = false;
        },
        error: (error) => {
          console.error('Error deleting lawyer:', error);
          alert('Error deleting lawyer. Please try again.');
          this.isDeleting = false;
        }
      });
    }
  }

  onModalClosed() {
    this.isModalOpen = false;
    this.isCreateMode = false;
    this.selectedCase = {} as CaseDto;
  }

  onModalSaved(entity: CreateCaseDto | UpdateCaseDto) {
    if (this.isCreateMode) {
      this.caseService.create(entity as CreateCaseDto).subscribe({
        next: () => {
          this.loadCases();
          this.isModalOpen = false;
          this.isCreateMode = false;
          this.selectedCase = {} as CaseDto;
        },
        error: (error) => {
          console.error('Error creating lawyer:', error);
          alert('Error creating lawyer. Please try again.');
        }
      });
    } else {
      this.caseService.update((entity as UpdateCaseDto).id, entity as UpdateCaseDto).subscribe({
        next: () => {
          this.loadCases();
          this.isModalOpen = false;
          this.isCreateMode = false;
          this.selectedCase = {} as CaseDto;
        },
        error: (error) => {
          console.error('Error updating lawyer:', error);
          alert('Error updating lawyer. Please try again.');
        }
      });
    }
  }

  onPageChange(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadCases();
    }
  }

  onPageSizeChange() {
    this.currentPage = 1;
    this.loadCases();
  }

  get pages(): number[] {
    const pages: number[] = [];
    const maxVisiblePages = 5;
    const halfVisible = Math.floor(maxVisiblePages / 2);
    
    let startPage = Math.max(1, this.currentPage - halfVisible);
    let endPage = Math.min(this.totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  }

  getDisplayRange(): string {
    const start = (this.currentPage - 1) * this.pageSize + 1;
    const end = Math.min(this.currentPage * this.pageSize, this.totalCount);
    return `${start} to ${end} of ${this.totalCount}`;
  }
   
}
