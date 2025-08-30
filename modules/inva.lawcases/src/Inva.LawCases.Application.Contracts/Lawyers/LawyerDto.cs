using Inva.LawCases.Cases;
using System.Collections.Generic;
using Volo.Abp.Application.Dtos;

namespace Inva.LawCases.Lawyers
{
    public class LawyerDto : FullAuditedEntityDto<int>
    {
        public string Name { get; set; }
        public string Position { get; set; }
        public string Mobile { get; set; }
        public string Address { get; set; }
        public IEnumerable<CaseDto> Cases { get; set; }
    }
}
