using System;
using Volo.Abp.Application.Dtos;

namespace Inva.LawCases.Hearings
{
    public class CreateHearingDto : EntityDto
    {
        public DateTime Date { get; set; }
        public string Decision { get; set; }
        public int CaseId { get; set; }
    }
}
