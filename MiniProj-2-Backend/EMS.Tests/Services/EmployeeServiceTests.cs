using NUnit.Framework;
using Moq;
using EMS.API.Services;
using EMS.API.Models;
using EMS.API.DTOs;
using MockQueryable.Moq;

namespace EMS.Tests.Services
{
    public class EmployeeServiceTests
    {
        private Mock<IEmployeeRepository> _repoMock;
        private EmployeeService _service;

        [SetUp]
        public void Setup()
        {
            _repoMock = new Mock<IEmployeeRepository>();
            _service = new EmployeeService(_repoMock.Object);
        }

        [Test]
        public async Task GetAll_ReturnsPagedResult()
        {
            var employees = new List<Employee>
            {
                new Employee
                {
                    Id = 1,
                    FirstName = "Sneha",
                    LastName = "Majhi",
                    Email = "sneha@test.com",
                    Phone = "1234567890",
                    Department = "IT",
                    Designation = "Developer",
                    Salary = 50000,
                    JoinDate = DateTime.Now,
                    Status = "Active",
                    CreatedAt = DateTime.Now,
                    UpdatedAt = DateTime.Now
                }
            };

            var mockQueryable = employees.AsQueryable().BuildMock();

            _repoMock.Setup(r => r.Query()).Returns(mockQueryable);

            var result = await _service.GetAll(new EmployeeQueryParams());

            Assert.That(result, Is.Not.Null);
            Assert.That(result.Data.Count, Is.EqualTo(1));
        }
    }
}