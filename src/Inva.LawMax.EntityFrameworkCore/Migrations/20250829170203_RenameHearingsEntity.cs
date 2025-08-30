using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Inva.LawMax.Migrations
{
    /// <inheritdoc />
    public partial class RenameHearingsEntity : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Hearing_Cases_CaseId",
                table: "Hearing");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Hearing",
                table: "Hearing");

            migrationBuilder.RenameTable(
                name: "Hearing",
                newName: "Hearings");

            migrationBuilder.RenameIndex(
                name: "IX_Hearing_CaseId",
                table: "Hearings",
                newName: "IX_Hearings_CaseId");

            migrationBuilder.AlterColumn<bool>(
                name: "IsDeleted",
                table: "Hearings",
                type: "bit",
                nullable: false,
                defaultValue: false,
                oldClrType: typeof(bool),
                oldType: "bit");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Hearings",
                table: "Hearings",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Hearings_Cases_CaseId",
                table: "Hearings",
                column: "CaseId",
                principalTable: "Cases",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Hearings_Cases_CaseId",
                table: "Hearings");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Hearings",
                table: "Hearings");

            migrationBuilder.RenameTable(
                name: "Hearings",
                newName: "Hearing");

            migrationBuilder.RenameIndex(
                name: "IX_Hearings_CaseId",
                table: "Hearing",
                newName: "IX_Hearing_CaseId");

            migrationBuilder.AlterColumn<bool>(
                name: "IsDeleted",
                table: "Hearing",
                type: "bit",
                nullable: false,
                oldClrType: typeof(bool),
                oldType: "bit",
                oldDefaultValue: false);

            migrationBuilder.AddPrimaryKey(
                name: "PK_Hearing",
                table: "Hearing",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Hearing_Cases_CaseId",
                table: "Hearing",
                column: "CaseId",
                principalTable: "Cases",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
