using Inva.LawCases.Hearings;
using Inva.LawCases.Lawyers;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Volo.Abp.Domain.Entities.Auditing;
using Volo.Abp.MultiTenancy;

namespace Inva.LawCases.Cases
{
    public class Case : FullAuditedEntity<int>, IMultiTenant
    {
        public int Number { get; set; }
        public DateOnly Year { get; set; }
        public string LitigationDegree { get; set; }
        public string FinalVerdict { get; set; }
        public int LawyerId { get; set; }
        public Guid? TenantId { get; set; }


        [ForeignKey(nameof(LawyerId))]
        public virtual Lawyer Lawyer { get; set; }

        public virtual IEnumerable<Hearing> Hearings { get; set; }
    }
}
