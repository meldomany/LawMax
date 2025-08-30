using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;

namespace Inva.LawCases.Cases
{
    public interface ICaseAppService : ICrudAppService<CaseDto, int, PagedAndSortedResultRequestDto, CreateCaseDto, UpdateCaseDto>
    {
    }
}
