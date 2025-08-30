using Inva.LawCases.Hearings;
using Inva.LawCases.Lawyers;
using System;
using System.Collections.Generic;
using Volo.Abp.Application.Dtos;

namespace Inva.LawCases.Cases
{
    public class UpdateCaseDto : EntityDto<int>
    {
        public int Number { get; set; }
        public DateOnly Year { get; set; }
        public string LitigationDegree { get; set; }
        public string FinalVerdict { get; set; }
        public int LawyerId { get; set; }
    }
}
