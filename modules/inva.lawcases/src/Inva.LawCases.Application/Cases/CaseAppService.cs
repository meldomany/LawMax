using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;
using Volo.Abp.Domain.Repositories;

namespace Inva.LawCases.Cases
{
    public class CaseAppService : CrudAppService<Case, CaseDto, int, PagedAndSortedResultRequestDto, CreateCaseDto, UpdateCaseDto>, ICaseAppService
    {
        public CaseAppService(IRepository<Case, int> repository) : base(repository)
        {
        }
    }
}
