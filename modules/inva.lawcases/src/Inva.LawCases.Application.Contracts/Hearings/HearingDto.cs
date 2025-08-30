using Inva.LawCases.Cases;
using System;
using Volo.Abp.Application.Dtos;

namespace Inva.LawCases.Hearings
{
    public class HearingDto : FullAuditedEntityDto<int>
    {
        public DateTime Date { get; set; }
        public string Decision { get; set; }
        public int CaseId { get; set; }
        public Guid? TenantId { get; set; }
        public virtual CaseDto Case { get; set; }
    }
}
