using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;
using Volo.Abp.Domain.Repositories;

namespace Inva.LawCases.Hearings
{
    public class HearingAppService :
        CrudAppService<Hearing, HearingDto, int, PagedAndSortedResultRequestDto, CreateHearingDto, UpdateHearingDto>, IHearingAppService
    {
        public HearingAppService(IRepository<Hearing, int> repository) : base(repository)
        {
        }
    }
}
