using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;

namespace Inva.LawCases.Hearings
{
    public interface IHearingAppService : ICrudAppService<
        HearingDto,
        int,
        PagedAndSortedResultRequestDto,
        CreateHearingDto,
        UpdateHearingDto>
    {
    }
}
