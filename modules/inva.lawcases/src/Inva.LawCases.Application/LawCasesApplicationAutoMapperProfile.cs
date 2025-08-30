using AutoMapper;
using Inva.LawCases.Cases;
using Inva.LawCases.Hearings;
using Inva.LawCases.Lawyers;
using Volo.Abp.AutoMapper;

namespace Inva.LawCases;

public class LawCasesApplicationAutoMapperProfile : Profile
{
    public LawCasesApplicationAutoMapperProfile()
    {
        CreateMap<Lawyer, LawyerDto>().ReverseMap();
        CreateMap<Lawyer, CreateLawyerDto>().ReverseMap().IgnoreFullAuditedObjectProperties();
        CreateMap<Lawyer, UpdateLawyerDto>().ReverseMap().IgnoreFullAuditedObjectProperties();

        CreateMap<Case, CaseDto>().ReverseMap();
        CreateMap<Case, CreateCaseDto>().ReverseMap().IgnoreFullAuditedObjectProperties();
        CreateMap<Case, UpdateCaseDto>().ReverseMap().IgnoreFullAuditedObjectProperties();

        CreateMap<Hearing, HearingDto>().ReverseMap();
        CreateMap<Hearing, CreateHearingDto>().ReverseMap().IgnoreFullAuditedObjectProperties();
        CreateMap<Hearing, UpdateHearingDto>().ReverseMap().IgnoreFullAuditedObjectProperties();

    }
}
