using System;
using Volo.Abp.Application.Dtos;

namespace Inva.LawCases.Cases
{
    public class CreateCaseDto : EntityDto
    {
        public int Number { get; set; }
        public DateOnly Year { get; set; }
        public string LitigationDegree { get; set; }
        public string FinalVerdict { get; set; }
        public int LawyerId { get; set; }
    }
}
