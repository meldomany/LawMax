using Inva.LawCases.Cases;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Volo.Abp.EntityFrameworkCore.Modeling;

namespace Inva.LawCases.Configurations
{
    public class CaseConfiguration : IEntityTypeConfiguration<Case>
    {
        public void Configure(EntityTypeBuilder<Case> builder)
        {
            builder.ConfigureByConvention();

            builder.Property(x => x.Number).IsRequired();

            builder.ToTable("Cases");
        }
    }
}
