using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Volo.Abp;
using Volo.Abp.Application.Dtos;

namespace Inva.LawCases.Cases
{
    [Area(LawCasesRemoteServiceConsts.ModuleName)]
    [RemoteService(Name = LawCasesRemoteServiceConsts.RemoteServiceName)]
    [Route("api/cases")]
    [Authorize]
    public class CaseController
    {
        private readonly ICaseAppService _caseAppService;

        public CaseController(ICaseAppService caseAppService)
        {
            this._caseAppService = caseAppService;
        }

        [HttpGet]
        public async Task<PagedResultDto<CaseDto>> GetListAsync(PagedAndSortedResultRequestDto request)
        {
            return await _caseAppService.GetListAsync(request);
        }

        [HttpGet]
        [Route("{id}")]
        public async Task<CaseDto> GetAsync(int id)
        {
            return await _caseAppService.GetAsync(id);
        }

        [HttpPost]
        public async Task<CaseDto> CreateAsync(CreateCaseDto input)
        {
            return await _caseAppService.CreateAsync(input);
        }

        [HttpPut]
        [Route("{id}")]
        public async Task<CaseDto> UpdateAsync(int id, UpdateCaseDto input)
        {
            return await _caseAppService.UpdateAsync(id, input);
        }

        [HttpDelete]
        [Route("{id}")]
        public async Task DeleteAsync(int id)
        {
            await _caseAppService.DeleteAsync(id);
        }
    }
}
