import { Injectable } from '@angular/core';
import { RestService } from '@abp/ng.core';

@Injectable({
  providedIn: 'root',
})
export class LawCasesService {
  apiName = 'LawCases';

  constructor(private restService: RestService) {}

  sample() {
    return this.restService.request<void, any>(
      { method: 'GET', url: '/api/law-cases/sample' },
      { apiName: this.apiName }
    );
  }
}
