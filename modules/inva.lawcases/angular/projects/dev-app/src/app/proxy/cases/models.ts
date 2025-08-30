import type { EntityDto, FullAuditedEntityDto } from '@abp/ng.core';
import type { LawyerDto } from '../lawyers/models';
import type { HearingDto } from '../hearings/models';

export interface CaseDto extends FullAuditedEntityDto<number> {
  number: number;
  year?: string;
  litigationDegree?: string;
  finalVerdict?: string;
  lawyerId: number;
  lawyer: LawyerDto;
  hearings: HearingDto[];
}

export interface CreateCaseDto extends EntityDto {
  number: number;
  year?: string;
  litigationDegree?: string;
  finalVerdict?: string;
  lawyerId: number;
}

export interface UpdateCaseDto extends EntityDto<number> {
  number: number;
  year?: string;
  litigationDegree?: string;
  finalVerdict?: string;
  lawyerId: number;
}
