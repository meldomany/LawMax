using Volo.Abp.Application.Dtos;

namespace Inva.LawCases.Lawyers
{
    public class UpdateLawyerDto : EntityDto<int>
    {
        public string Name { get; set; }
        public string Position { get; set; }
        public string Mobile { get; set; }
        public string Address { get; set; }
    }
}
