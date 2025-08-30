import type { EntityDto, FullAuditedEntityDto } from '@abp/ng.core';
import type { CaseDto } from '../cases/models';

export interface CreateHearingDto extends EntityDto {
  date?: string;
  decision?: string;
  caseId: number;
}

export interface HearingDto extends FullAuditedEntityDto<number> {
  date?: string;
  decision?: string;
  caseId: number;
  tenantId?: string;
  case: CaseDto;
}

export interface UpdateHearingDto extends EntityDto<number> {
  date?: string;
  decision?: string;
  caseId: number;
}
