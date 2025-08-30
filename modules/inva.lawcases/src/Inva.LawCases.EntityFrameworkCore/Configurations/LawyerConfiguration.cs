using Inva.LawCases.Lawyers;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Volo.Abp.EntityFrameworkCore.Modeling;

namespace Inva.LawCases.Configurations
{
    public class LawyerConfiguration : IEntityTypeConfiguration<Lawyer>
    {
        public void Configure(EntityTypeBuilder<Lawyer> builder)
        {
            builder.ConfigureByConvention();
            
            builder.Property(x => x.Name).IsRequired().HasMaxLength(LawCasesConsts.TextMaxLength);
            
            builder.Property(x => x.Mobile).IsRequired().HasMaxLength(LawCasesConsts.TextMaxLength);

            builder.ToTable("Lawyers");
        }
    }
}
