import type { CreateLawyerDto, LawyerDto, UpdateLawyerDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LawyerService {
  apiName = 'LawCases';
  

  create = (input: CreateLawyerDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LawyerDto>({
      method: 'POST',
      url: '/api/lawyers',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/lawyers/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LawyerDto>({
      method: 'GET',
      url: `/api/lawyers/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (request: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LawyerDto>>({
      method: 'GET',
      url: '/api/lawyers',
      params: { sorting: request.sorting, skipCount: request.skipCount, maxResultCount: request.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: number, input: UpdateLawyerDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LawyerDto>({
      method: 'PUT',
      url: `/api/lawyers/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
