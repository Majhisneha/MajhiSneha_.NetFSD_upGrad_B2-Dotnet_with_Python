using NUnit.Framework;
using EMS.API.Data;
using EMS.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EMS.Tests.Integration
{
    public class EmployeeIntegrationTests
    {
        private AppDbContext _context;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<AppDbContext>()
                .UseInMemoryDatabase("TestDB")
                .Options;

            _context = new AppDbContext(options);
        }

        [TearDown]
        public void Cleanup()
        {
            _context.Dispose();
        }

        [Test]
        public void AddEmployee_SavesToDb()
        {
            var emp = new Employee
            {
                FirstName = "Sneha",
                LastName = "Majhi",
                Email = "test@test.com",
                Phone = "1234567890",
                Department = "IT",
                Designation = "Developer",
                Salary = 50000,
                JoinDate = DateTime.Now,
                Status = "Active",
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };

            _context.Employees.Add(emp);
            _context.SaveChanges();

            Assert.That(_context.Employees.Count(), Is.EqualTo(1));
        }
    }
}