import type { CreateHearingDto, HearingDto, UpdateHearingDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HearingService {
  apiName = 'LawCases';
  

  create = (input: CreateHearingDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, HearingDto>({
      method: 'POST',
      url: '/api/hearings',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/hearings/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, HearingDto>({
      method: 'GET',
      url: `/api/hearings/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (request: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<HearingDto>>({
      method: 'GET',
      url: '/api/hearings',
      params: { sorting: request.sorting, skipCount: request.skipCount, maxResultCount: request.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: number, input: UpdateHearingDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, HearingDto>({
      method: 'PUT',
      url: `/api/hearings/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
