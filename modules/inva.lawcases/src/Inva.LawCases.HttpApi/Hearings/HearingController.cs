using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Volo.Abp;
using Volo.Abp.Application.Dtos;

namespace Inva.LawCases.Hearings
{
    [Area(LawCasesRemoteServiceConsts.ModuleName)]
    [RemoteService(Name = LawCasesRemoteServiceConsts.RemoteServiceName)]
    [Route("api/hearings")]
    [Authorize]
    public class HearingController
    {
        private readonly IHearingAppService _hearingAppService;

        public HearingController(IHearingAppService hearingAppService)
        {
            this._hearingAppService = hearingAppService;
        }

        [HttpGet]
        public async Task<PagedResultDto<HearingDto>> GetListAsync(PagedAndSortedResultRequestDto request)
        {
            return await _hearingAppService.GetListAsync(request);
        }

        [HttpGet]
        [Route("{id}")]
        public async Task<HearingDto> GetAsync(int id)
        {
            return await _hearingAppService.GetAsync(id);
        }

        [HttpPost]
        public async Task<HearingDto> CreateAsync(CreateHearingDto input)
        {
            return await _hearingAppService.CreateAsync(input);
        }

        [HttpPut]
        [Route("{id}")]
        public async Task<HearingDto> UpdateAsync(int id, UpdateHearingDto input)
        {
            return await _hearingAppService.UpdateAsync(id, input);
        }

        [HttpDelete]
        [Route("{id}")]
        public async Task DeleteAsync(int id)
        {
            await _hearingAppService.DeleteAsync(id);
        }
    }
}
