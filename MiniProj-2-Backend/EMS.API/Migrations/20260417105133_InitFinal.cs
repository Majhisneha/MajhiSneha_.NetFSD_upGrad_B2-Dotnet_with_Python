using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace EMS.API.Migrations
{
    /// <inheritdoc />
    public partial class InitFinal : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Employees",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FirstName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    LastName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Phone = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Department = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Designation = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Salary = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    JoinDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Employees", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Username = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    PasswordHash = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Role = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Employees",
                columns: new[] { "Id", "CreatedAt", "Department", "Designation", "Email", "FirstName", "JoinDate", "LastName", "Phone", "Salary", "Status", "UpdatedAt" },
                values: new object[,]
                {
                    { 1, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Engineering", "Software Engineer", "priya.p@ems.com", "Priya", new DateTime(2023, 1, 15, 0, 0, 0, 0, DateTimeKind.Unspecified), "Prabhu", "9876543210", 75000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 2, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Marketing", "Marketing Lead", "rajesh.k@ems.com", "Rajesh", new DateTime(2023, 2, 10, 0, 0, 0, 0, DateTimeKind.Unspecified), "Kumar", "9876543211", 65000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 3, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "HR", "HR Manager", "anita.d@ems.com", "Anita", new DateTime(2023, 3, 5, 0, 0, 0, 0, DateTimeKind.Unspecified), "Desai", "9876543212", 60000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 4, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Finance", "Accountant", "vikram.s@ems.com", "Vikram", new DateTime(2023, 4, 20, 0, 0, 0, 0, DateTimeKind.Unspecified), "Singh", "9876543213", 55000m, "Inactive", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 5, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Operations", "Operations Lead", "sneha.r@ems.com", "Sneha", new DateTime(2023, 5, 12, 0, 0, 0, 0, DateTimeKind.Unspecified), "Reddy", "9876543214", 62000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 6, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Engineering", "Senior Dev", "amit.s@ems.com", "Amit", new DateTime(2023, 6, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Sharma", "9876543215", 85000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 7, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Marketing", "SEO Specialist", "kavita.p@ems.com", "Kavita", new DateTime(2023, 6, 15, 0, 0, 0, 0, DateTimeKind.Unspecified), "Patil", "9876543216", 45000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 8, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Engineering", "QA Engineer", "rahul.v@ems.com", "Rahul", new DateTime(2023, 7, 10, 0, 0, 0, 0, DateTimeKind.Unspecified), "Verma", "9876543217", 50000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 9, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Finance", "Financial Analyst", "divya.n@ems.com", "Divya", new DateTime(2023, 8, 5, 0, 0, 0, 0, DateTimeKind.Unspecified), "Nair", "9876543218", 58000m, "Inactive", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 10, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Operations", "Logistics Mgr", "suresh.i@ems.com", "Suresh", new DateTime(2023, 9, 20, 0, 0, 0, 0, DateTimeKind.Unspecified), "Iyer", "9876543219", 60000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 11, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "HR", "Recruiter", "meera.k@ems.com", "Meera", new DateTime(2023, 10, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Kapoor", "9876543220", 40000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 12, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Engineering", "Frontend Dev", "arjun.r@ems.com", "Arjun", new DateTime(2023, 10, 15, 0, 0, 0, 0, DateTimeKind.Unspecified), "Rao", "9876543221", 65000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 13, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Marketing", "Content Writer", "pooja.g@ems.com", "Pooja", new DateTime(2023, 11, 5, 0, 0, 0, 0, DateTimeKind.Unspecified), "Gupta", "9876543222", 42000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 14, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Engineering", "Tech Lead", "venkat.k@ems.com", "Venkat", new DateTime(2023, 11, 20, 0, 0, 0, 0, DateTimeKind.Unspecified), "Krishnan", "9876543223", 95000m, "Active", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) },
                    { 15, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Finance", "Auditor", "neha.j@ems.com", "Neha", new DateTime(2023, 12, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Joshi", "9876543224", 70000m, "Inactive", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified) }
                });

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CreatedAt", "PasswordHash", "Role", "Username" },
                values: new object[,]
                {
                    { 1, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "$2a$11$REAL_GENERATED_HASH", "Admin", "admin" },
                    { 2, new DateTime(2024, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "$2a$11$REAL_GENERATED_HASH", "Viewer", "viewer" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Users_Username",
                table: "Users",
                column: "Username",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Employees");

            migrationBuilder.DropTable(
                name: "Users");
        }
    }
}
