using NUnit.Framework;
using Moq;
using Microsoft.AspNetCore.Mvc;
using EMS.API.Controllers;
using EMS.API.Services;
using EMS.API.Models;
using MockQueryable.Moq;

namespace EMS.Tests.Controllers
{
    public class EmployeesControllerTests
    {
        private Mock<IEmployeeRepository> _repoMock;
        private EmployeeService _service;
        private EmployeesController _controller;

        [SetUp]
        public void Setup()
        {
            _repoMock = new Mock<IEmployeeRepository>();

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
            _repoMock.Setup(r => r.GetByIdAsync(1))
                     .ReturnsAsync(employees[0]);

            _service = new EmployeeService(_repoMock.Object);

            // ✅ CORRECT constructor (NO IEmployeeService)
            _controller = new EmployeesController(_repoMock.Object, _service);
        }

        [Test]
        public async Task GetAll_ReturnsOk()
        {
            var result = await _controller.GetAll(null, null, null, 1, 10);

            Assert.That(result, Is.InstanceOf<OkObjectResult>());
        }

        [Test]
        public async Task Get_ReturnsOk_WhenFound()
        {
            var result = await _controller.Get(1);

            Assert.That(result, Is.InstanceOf<OkObjectResult>());
        }

        [Test]
        public async Task Get_ReturnsNotFound_WhenNotExists()
        {
            _repoMock.Setup(r => r.GetByIdAsync(99))
                     .ReturnsAsync((Employee)null);

            var result = await _controller.Get(99);

            Assert.That(result, Is.InstanceOf<NotFoundResult>());
        }
    }
}