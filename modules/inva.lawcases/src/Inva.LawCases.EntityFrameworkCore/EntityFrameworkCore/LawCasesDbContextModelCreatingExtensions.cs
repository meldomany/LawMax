using Inva.LawCases.Configurations;
using Microsoft.EntityFrameworkCore;
using Volo.Abp;

namespace Inva.LawCases.EntityFrameworkCore;

public static class LawCasesDbContextModelCreatingExtensions
{
    public static void ConfigureLawCases(
        this ModelBuilder builder)
    {
        Check.NotNull(builder, nameof(builder));

        builder.ApplyConfiguration(new CaseConfiguration());
        builder.ApplyConfiguration(new LawyerConfiguration());
        builder.ApplyConfiguration(new HearingConfiguration());
    }
}
