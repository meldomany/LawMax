using Inva.LawCases.Cases;
using System;
using System.Collections.Generic;
using Volo.Abp.Domain.Entities.Auditing;
using Volo.Abp.MultiTenancy;

namespace Inva.LawCases.Lawyers
{
    public class Lawyer : FullAuditedEntity<int>, IMultiTenant
    {
        public string Name { get; set; }
        public string Position { get; set; }
        public string Mobile { get; set; }
        public string Address { get; set; }
        public Guid? TenantId { get; set; }
        public virtual IEnumerable<Case> Cases { get; set; }
    }
}
