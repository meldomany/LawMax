import type { EntityDto, FullAuditedEntityDto } from '@abp/ng.core';
import type { CaseDto } from '../cases/models';

export interface CreateLawyerDto extends EntityDto {
  name?: string;
  position?: string;
  mobile?: string;
  address?: string;
}

export interface LawyerDto extends FullAuditedEntityDto<number> {
  name?: string;
  position?: string;
  mobile?: string;
  address?: string;
  cases: CaseDto[];
}

export interface UpdateLawyerDto extends EntityDto<number> {
  name?: string;
  position?: string;
  mobile?: string;
  address?: string;
}
