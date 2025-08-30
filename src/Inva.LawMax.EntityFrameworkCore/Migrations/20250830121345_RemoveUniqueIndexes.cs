using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Inva.LawMax.Migrations
{
    /// <inheritdoc />
    public partial class RemoveUniqueIndexes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Lawyers_Mobile",
                table: "Lawyers");

            migrationBuilder.DropIndex(
                name: "IX_Lawyers_Name",
                table: "Lawyers");

            migrationBuilder.DropIndex(
                name: "IX_Cases_Number",
                table: "Cases");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateIndex(
                name: "IX_Lawyers_Mobile",
                table: "Lawyers",
                column: "Mobile",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Lawyers_Name",
                table: "Lawyers",
                column: "Name",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Cases_Number",
                table: "Cases",
                column: "Number",
                unique: true);
        }
    }
}
