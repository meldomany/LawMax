using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;
using Volo.Abp.Domain.Repositories;

namespace Inva.LawCases.Lawyers
{
    public class LawyerAppService : CrudAppService<
        Lawyer,
        LawyerDto,
        int,
        PagedAndSortedResultRequestDto,
        CreateLawyerDto,
        UpdateLawyerDto>, ILawyerAppService
    {
        public LawyerAppService(IRepository<Lawyer, int> repository) : base(repository)
        {
        }
    }
}
