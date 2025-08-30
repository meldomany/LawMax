using Inva.LawCases.Cases;
using Inva.LawCases.Hearings;
using Inva.LawCases.Lawyers;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Volo.Abp.Data;
using Volo.Abp.DependencyInjection;
using Volo.Abp.Domain.Repositories;
using Volo.Abp.MultiTenancy;
using Volo.Abp.Uow;

namespace Inva.LawCases.Seeding
{
    public class LawCasesDataSeedContributor : IDataSeedContributor, ITransientDependency
    {
        private readonly IRepository<Lawyer, int> _lawyerRepository;
        private readonly IRepository<Case, int> _caseRepository;
        private readonly IRepository<Hearing, int> _hearingRepository;
        private readonly ICurrentTenant _currentTenant;

        public LawCasesDataSeedContributor(
            IRepository<Lawyer, int> lawyerRepository,
            IRepository<Case, int> caseRepository,
            IRepository<Hearing, int> hearingRepository,
            ICurrentTenant currentTenant)
        {
            _lawyerRepository = lawyerRepository;
            _caseRepository = caseRepository;
            _hearingRepository = hearingRepository;
            _currentTenant = currentTenant;
        }

        [UnitOfWork]
        public async Task SeedAsync(DataSeedContext context)
        {
            using (_currentTenant.Change(context?.TenantId))
            {
                await SeedLawyersAsync();
                await SeedCasesAsync();
                await SeedHearingsAsync();
            }
        }

        private async Task SeedLawyersAsync()
        {
            if (await _lawyerRepository.GetCountAsync() > 0)
            {
                return;
            }

            var lawyers = new List<Lawyer>
            {
                new Lawyer
                {
                    Name = "Ahmed Mohamed",
                    Position = "Senior Lawyer",
                    Mobile = "+201234567890",
                    Address = "123 Main St, Cairo, Egypt",
                    TenantId = _currentTenant.Id
                },
                new Lawyer
                {
                    Name = "Fatma Hassan",
                    Position = "Junior Lawyer",
                    Mobile = "+201098765432",
                    Address = "456 Oak St, Alexandria, Egypt",
                    TenantId = _currentTenant.Id
                },
                new Lawyer
                {
                    Name = "Mohamed Ali",
                    Position = "Legal Consultant",
                    Mobile = "+201112223334",
                    Address = "789 Palm St, Giza, Egypt",
                    TenantId = _currentTenant.Id
                }
            };

            await _lawyerRepository.InsertManyAsync(lawyers, autoSave: true);
        }

        private async Task SeedCasesAsync()
        {
            if (await _caseRepository.GetCountAsync() > 0)
            {
                return;
            }

            var lawyers = await _lawyerRepository.GetListAsync();

            var cases = new List<Case>
            {
                new Case
                {
                    Number = 2024001,
                    Year = new DateOnly(2024, 1, 15),
                    LitigationDegree = "First Degree",
                    FinalVerdict = "Pending",
                    LawyerId = lawyers[0].Id,
                    TenantId = _currentTenant.Id
                },
                new Case
                {
                    Number = 2024002,
                    Year = new DateOnly(2024, 2, 20),
                    LitigationDegree = "Second Degree",
                    FinalVerdict = "Dismissed",
                    LawyerId = lawyers[1].Id,
                    TenantId = _currentTenant.Id
                },
                new Case
                {
                    Number = 2024003,
                    Year = new DateOnly(2024, 3, 10),
                    LitigationDegree = "First Degree",
                    FinalVerdict = "Approved",
                    LawyerId = lawyers[2].Id,
                    TenantId = _currentTenant.Id
                }
            };

            await _caseRepository.InsertManyAsync(cases, autoSave: true);
        }

        private async Task SeedHearingsAsync()
        {
            if (await _hearingRepository.GetCountAsync() > 0)
            {
                return;
            }

            var cases = await _caseRepository.GetListAsync();

            var hearings = new List<Hearing>
            {
                new Hearing
                {
                    Date = new DateTime(2024, 1, 20, 10, 0, 0),
                    Decision = "Initial hearing, case adjourned",
                    CaseId = cases[0].Id,
                    TenantId = _currentTenant.Id
                },
                new Hearing
                {
                    Date = new DateTime(2024, 2, 25, 14, 30, 0),
                    Decision = "Final hearing, case dismissed",
                    CaseId = cases[1].Id,
                    TenantId = _currentTenant.Id
                },
                new Hearing
                {
                    Date = new DateTime(2024, 3, 15, 9, 0, 0),
                    Decision = "Initial hearing, evidence presented",
                    CaseId = cases[2].Id,
                    TenantId = _currentTenant.Id
                },
                new Hearing
                {
                    Date = new DateTime(2024, 3, 20, 11, 0, 0),
                    Decision = "Final hearing, case approved",
                    CaseId = cases[2].Id,
                    TenantId = _currentTenant.Id
                }
            };

            await _hearingRepository.InsertManyAsync(hearings, autoSave: true);
        }
    }

}
