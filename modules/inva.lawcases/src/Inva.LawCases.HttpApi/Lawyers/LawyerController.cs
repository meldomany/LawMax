using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Volo.Abp;
using Volo.Abp.Application.Dtos;

namespace Inva.LawCases.Lawyers
{
    [Area(LawCasesRemoteServiceConsts.ModuleName)]
    [RemoteService(Name = LawCasesRemoteServiceConsts.RemoteServiceName)]
    [Route("api/lawyers")]
    [Authorize]
    public class LawyerController
    {
        private readonly ILawyerAppService _lawyerAppService;

        public LawyerController(ILawyerAppService lawyerAppService)
        {
            this._lawyerAppService = lawyerAppService;
        }

        [HttpGet]
        public async Task<PagedResultDto<LawyerDto>> GetListAsync(PagedAndSortedResultRequestDto request)
        {
            return await _lawyerAppService.GetListAsync(request);
        }

        [HttpGet]
        [Route("{id}")]
        public async Task<LawyerDto> GetAsync(int id)
        {
            return await _lawyerAppService.GetAsync(id);
        }

        [HttpPost]
        public async Task<LawyerDto> CreateAsync(CreateLawyerDto input)
        {
            return await _lawyerAppService.CreateAsync(input);
        }

        [HttpPut]
        [Route("{id}")]
        public async Task<LawyerDto> UpdateAsync(int id, UpdateLawyerDto input)
        {
            return await _lawyerAppService.UpdateAsync(id, input);
        }

        [HttpDelete]
        [Route("{id}")]
        public async Task DeleteAsync(int id)
        {
            await _lawyerAppService.DeleteAsync(id);
        }
    }
}
