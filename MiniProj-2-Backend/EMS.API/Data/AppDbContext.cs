using EMS.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EMS.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Employee> Employees { get; set; }
        public DbSet<AppUser> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // ==================== 1. CONFIGURATION ====================

            // Set Email as Unique for Employees
            modelBuilder.Entity<Employee>()
               .Property(e => e.Salary)
               .HasPrecision(18, 2);            

            // Set Username as Unique for AppUsers
            modelBuilder.Entity<AppUser>()
                .HasIndex(u => u.Username)
                .IsUnique();

            // ==================== 2. SEED DATA ====================

            // --- App Users (Admin / Viewer) ---
            // Note: If these hashes don't match your BCrypt version, 
            // just use the "Sign Up" button on your frontend to create new users.
            // Default credentials attempted: admin/admin123 and viewer/viewer123
            modelBuilder.Entity<AppUser>().HasData(
    new AppUser
    {
        Id = 1,
        Username = "admin",
        PasswordHash = "$2a$11$EEMIWcweFOeknIN1.9NBze/S3frq91ftaVAhQmafJ./v0vyA.ngvu",
        Role = "Admin",
        CreatedAt = new DateTime(2024, 1, 1)
    },
    new AppUser
    {
        Id = 2,
        Username = "viewer",
        PasswordHash = "$2a$11$B8V6lJipKorOjwaPlllHwOWRiKzy84x9kQVfFb5B1mvRzhnevbiMe",
        Role = "Viewer",
        CreatedAt = new DateTime(2024, 1, 1)
    },
    new AppUser
    {
        Id = 3,
        Username = "testuser",
        PasswordHash = "$2a$11$eEmppJYn0s2C3a0WtvNms.GtuVFBUiYl.wjQdm3C/m1rqXYz92MK6",
        Role = "Viewer",
        CreatedAt = DateTime.Now
    }
);

            // --- Employees (15 Records) ---
            modelBuilder.Entity<Employee>().HasData(
                new Employee { Id = 1, FirstName = "Priya", LastName = "Prabhu", Email = "priya.p@ems.com", Phone = "9876543210", Department = "Engineering", Designation = "Software Engineer", Salary = 75000, JoinDate = new DateTime(2023, 01, 15), Status = "Active" },
                new Employee { Id = 2, FirstName = "Rajesh", LastName = "Kumar", Email = "rajesh.k@ems.com", Phone = "9876543211", Department = "Marketing", Designation = "Marketing Lead", Salary = 65000, JoinDate = new DateTime(2023, 02, 10), Status = "Active" },
                new Employee { Id = 3, FirstName = "Anita", LastName = "Desai", Email = "anita.d@ems.com", Phone = "9876543212", Department = "HR", Designation = "HR Manager", Salary = 60000, JoinDate = new DateTime(2023, 03, 05), Status = "Active" },
                new Employee { Id = 4, FirstName = "Vikram", LastName = "Singh", Email = "vikram.s@ems.com", Phone = "9876543213", Department = "Finance", Designation = "Accountant", Salary = 55000, JoinDate = new DateTime(2023, 04, 20), Status = "Inactive" },
                new Employee { Id = 5, FirstName = "Sneha", LastName = "Reddy", Email = "sneha.r@ems.com", Phone = "9876543214", Department = "Operations", Designation = "Operations Lead", Salary = 62000, JoinDate = new DateTime(2023, 05, 12), Status = "Active" },
                new Employee { Id = 6, FirstName = "Amit", LastName = "Sharma", Email = "amit.s@ems.com", Phone = "9876543215", Department = "Engineering", Designation = "Senior Dev", Salary = 85000, JoinDate = new DateTime(2023, 06, 01), Status = "Active" },
                new Employee { Id = 7, FirstName = "Kavita", LastName = "Patil", Email = "kavita.p@ems.com", Phone = "9876543216", Department = "Marketing", Designation = "SEO Specialist", Salary = 45000, JoinDate = new DateTime(2023, 06, 15), Status = "Active" },
                new Employee { Id = 8, FirstName = "Rahul", LastName = "Verma", Email = "rahul.v@ems.com", Phone = "9876543217", Department = "Engineering", Designation = "QA Engineer", Salary = 50000, JoinDate = new DateTime(2023, 07, 10), Status = "Active" },
                new Employee { Id = 9, FirstName = "Divya", LastName = "Nair", Email = "divya.n@ems.com", Phone = "9876543218", Department = "Finance", Designation = "Financial Analyst", Salary = 58000, JoinDate = new DateTime(2023, 08, 05), Status = "Inactive" },
                new Employee { Id = 10, FirstName = "Suresh", LastName = "Iyer", Email = "suresh.i@ems.com", Phone = "9876543219", Department = "Operations", Designation = "Logistics Mgr", Salary = 60000, JoinDate = new DateTime(2023, 09, 20), Status = "Active" },
                new Employee { Id = 11, FirstName = "Meera", LastName = "Kapoor", Email = "meera.k@ems.com", Phone = "9876543220", Department = "HR", Designation = "Recruiter", Salary = 40000, JoinDate = new DateTime(2023, 10, 01), Status = "Active" },
                new Employee { Id = 12, FirstName = "Arjun", LastName = "Rao", Email = "arjun.r@ems.com", Phone = "9876543221", Department = "Engineering", Designation = "Frontend Dev", Salary = 65000, JoinDate = new DateTime(2023, 10, 15), Status = "Active" },
                new Employee { Id = 13, FirstName = "Pooja", LastName = "Gupta", Email = "pooja.g@ems.com", Phone = "9876543222", Department = "Marketing", Designation = "Content Writer", Salary = 42000, JoinDate = new DateTime(2023, 11, 05), Status = "Active" },
                new Employee { Id = 14, FirstName = "Venkat", LastName = "Krishnan", Email = "venkat.k@ems.com", Phone = "9876543223", Department = "Engineering", Designation = "Tech Lead", Salary = 95000, JoinDate = new DateTime(2023, 11, 20), Status = "Active" },
                new Employee { Id = 15, FirstName = "Neha", LastName = "Joshi", Email = "neha.j@ems.com", Phone = "9876543224", Department = "Finance", Designation = "Auditor", Salary = 70000, JoinDate = new DateTime(2023, 12, 01), Status = "Inactive" }
            );
    
        }

    }
}