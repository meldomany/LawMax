import { PagedAndSortedResultRequestDto } from '@abp/ng.core';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HearingDto, HearingService, CreateHearingDto, UpdateHearingDto } from '../../../../../../dev-app/src/app/proxy/hearings';
import { HearingModal } from '../hearing-modal/hearing-modal';

@Component({
  selector: 'lib-list-hearing',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, HearingModal],
  templateUrl: './list-hearing.html',
  styleUrl: './list-hearing.css'
})
export class ListHearing {
hearings: HearingDto[] = [];
  totalCount: number = 0;
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 0;
  isLoading: boolean = false;
  
  selectedHearing: HearingDto = {} as HearingDto;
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

  constructor(private hearingService: HearingService) {}

  ngOnInit() {
    this.loadHearings();
  }

  loadHearings() {
    this.isLoading = true;
    this.request.skipCount = (this.currentPage - 1) * this.pageSize;
    this.request.maxResultCount = this.pageSize;

    this.hearingService.getList(this.request).subscribe({
      next: (result) => {
        this.hearings = result.items;
        this.totalCount = result.totalCount;
        this.totalPages = Math.ceil(this.totalCount / this.pageSize);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading hearings:', error);
        this.isLoading = false;
      }
    });
  }

  onAddHearing() {
    this.isCreateMode = true;
    this.isEditMode = true;
    this.isModalOpen = true;
  }

  onViewHearing(entity: HearingDto) {
    this.selectedHearing = { ...entity };
    this.isCreateMode = false;
    this.isEditMode = false;
    this.isModalOpen = true;
  }

  onEditHearing(entity: HearingDto) {
    this.selectedHearing = { ...entity };
    this.isCreateMode = false;
    this.isEditMode = true;
    this.isModalOpen = true;
  }

  onDeleteHearing(entity: HearingDto) {
    if (confirm(`Are you sure you want to delete ${entity.date}? This action cannot be undone.`)) {
      this.isDeleting = true;
      this.hearingService.delete(entity.id).subscribe({
        next: () => {
          this.loadHearings();
          this.isDeleting = false;
        },
        error: (error) => {
          console.error('Error deleting hearing:', error);
          alert('Error deleting hearing. Please try again.');
          this.isDeleting = false;
        }
      });
    }
  }

  onModalClosed() {
    this.isModalOpen = false;
    this.isCreateMode = false;
    this.selectedHearing = {} as HearingDto;
  }

  onModalSaved(entity: CreateHearingDto | UpdateHearingDto) {
    if (this.isCreateMode) {
      this.hearingService.create(entity as CreateHearingDto).subscribe({
        next: () => {
          this.loadHearings();
          this.isModalOpen = false;
          this.isCreateMode = false;
          this.selectedHearing = {} as HearingDto;
        },
        error: (error) => {
          console.error('Error creating hearing:', error);
          alert('Error creating hearing. Please try again.');
        }
      });
    } else {
      this.hearingService.update((entity as UpdateHearingDto).id, entity as UpdateHearingDto).subscribe({
        next: () => {
          this.loadHearings();
          this.isModalOpen = false;
          this.isCreateMode = false;
          this.selectedHearing = {} as HearingDto;
        },
        error: (error) => {
          console.error('Error updating hearing:', error);
          alert('Error updating hearing. Please try again.');
        }
      });
    }
  }

  onPageChange(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadHearings();
    }
  }

  onPageSizeChange() {
    this.currentPage = 1;
    this.loadHearings();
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
