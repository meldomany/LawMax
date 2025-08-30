import { Component, OnInit } from '@angular/core';
import { CreateLawyerDto, LawyerDto, UpdateLawyerDto } from '../../../../../../dev-app/src/app/proxy/lawyers/models';
import { LawyerService } from '../../../../../../dev-app/src/app/proxy/lawyers';
import { PagedAndSortedResultRequestDto } from '@abp/ng.core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LawyerModal } from '../lawyer-modal/lawyer-modal';

@Component({
  selector: 'lib-list-lawyers',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, LawyerModal],
  templateUrl: './list-lawyers.html',
  styleUrl: './list-lawyers.css'
})
export class ListLawyers implements OnInit {
  lawyers: LawyerDto[] = [];
  totalCount: number = 0;
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 0;
  isLoading: boolean = false;
  
  selectedLawyer: LawyerDto = {} as LawyerDto;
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

  constructor(private lawyerService: LawyerService) {}

  ngOnInit() {
    this.loadLawyers();
  }

  loadLawyers() {
    this.isLoading = true;
    this.request.skipCount = (this.currentPage - 1) * this.pageSize;
    this.request.maxResultCount = this.pageSize;

    this.lawyerService.getList(this.request).subscribe({
      next: (result) => {
        this.lawyers = result.items;
        this.totalCount = result.totalCount;
        this.totalPages = Math.ceil(this.totalCount / this.pageSize);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading lawyers:', error);
        this.isLoading = false;
      }
    });
  }

  onAddLawyer() {
    this.selectedLawyer = {
      name: '',
      position: '',
      mobile: '',
      address: ''
    } as LawyerDto;
    this.isCreateMode = true;
    this.isEditMode = true;
    this.isModalOpen = true;
  }

  onViewLawyer(lawyer: LawyerDto) {
    this.selectedLawyer = { ...lawyer };
    this.isCreateMode = false;
    this.isEditMode = false;
    this.isModalOpen = true;
  }

  onEditLawyer(lawyer: LawyerDto) {
    this.selectedLawyer = { ...lawyer };
    this.isCreateMode = false;
    this.isEditMode = true;
    this.isModalOpen = true;
  }

  onDeleteLawyer(lawyer: LawyerDto) {
    if (confirm(`Are you sure you want to delete ${lawyer.name}? This action cannot be undone.`)) {
      this.isDeleting = true;
      this.lawyerService.delete(lawyer.id).subscribe({
        next: () => {
          this.loadLawyers();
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
    this.selectedLawyer = {} as LawyerDto;
  }

  onModalSaved(lawyerDto: CreateLawyerDto | UpdateLawyerDto) {
    if (this.isCreateMode) {
      this.lawyerService.create(lawyerDto as CreateLawyerDto).subscribe({
        next: () => {
          this.loadLawyers();
          this.isModalOpen = false;
          this.isCreateMode = false;
          this.selectedLawyer = {} as LawyerDto;
        },
        error: (error) => {
          console.error('Error creating lawyer:', error);
          alert('Error creating lawyer. Please try again.');
        }
      });
    } else {
      this.lawyerService.update((lawyerDto as UpdateLawyerDto).id, lawyerDto as UpdateLawyerDto).subscribe({
        next: () => {
          this.loadLawyers();
          this.isModalOpen = false;
          this.isCreateMode = false;
          this.selectedLawyer = {} as LawyerDto;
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
      this.loadLawyers();
    }
  }

  onPageSizeChange() {
    this.currentPage = 1;
    this.loadLawyers();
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
