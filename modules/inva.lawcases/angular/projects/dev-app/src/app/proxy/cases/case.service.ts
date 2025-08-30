import type { CaseDto, CreateCaseDto, UpdateCaseDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CaseService {
  apiName = 'LawCases';
  

  create = (input: CreateCaseDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CaseDto>({
      method: 'POST',
      url: '/api/cases',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/cases/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CaseDto>({
      method: 'GET',
      url: `/api/cases/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (request: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<CaseDto>>({
      method: 'GET',
      url: '/api/cases',
      params: { sorting: request.sorting, skipCount: request.skipCount, maxResultCount: request.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: number, input: UpdateCaseDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, CaseDto>({
      method: 'PUT',
      url: `/api/cases/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
