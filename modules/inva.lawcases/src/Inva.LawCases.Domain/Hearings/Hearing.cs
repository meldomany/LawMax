using Inva.LawCases.Cases;
using System;
using System.ComponentModel.DataAnnotations.Schema;
using Volo.Abp.Domain.Entities.Auditing;
using Volo.Abp.MultiTenancy;

namespace Inva.LawCases.Hearings
{
    public class Hearing : FullAuditedEntity<int>, IMultiTenant
    {
        public DateTime Date { get; set; }
        public string Decision { get; set; }
        public int CaseId { get; set; }
        public Guid? TenantId { get; set; }

        [ForeignKey(nameof(CaseId))]
        public virtual Case Case { get; set; }
    }
}
