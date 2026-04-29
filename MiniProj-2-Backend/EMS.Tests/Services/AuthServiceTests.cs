using NUnit.Framework;
using EMS.API.Services;
using EMS.API.Data;
using EMS.API.DTOs;
using EMS.API.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace EMS.Tests.Services
{
    public class AuthServiceTests
    {
        private AuthService _service;
        private AppDbContext _context;

        [SetUp]
        public void Setup()
        {
            var options = new DbContextOptionsBuilder<AppDbContext>()
                // ✅ unique DB every test
                .UseInMemoryDatabase(Guid.NewGuid().ToString())
                .Options;

            _context = new AppDbContext(options);

            var config = new ConfigurationBuilder()
                .AddInMemoryCollection(new Dictionary<string, string?>
                {
                    // ✅ FIXED LONG KEY
                    {"Jwt:Key", "ThisIsASecretKey_ThisIsASecretKey_12345"},
                    {"Jwt:Issuer", "Test"},
                    {"Jwt:Audience", "Test"},
                    {"Jwt:ExpiryHours", "1"}
                })
                .Build();

            _service = new AuthService(_context, config);
        }

        [TearDown]
        public void Cleanup()
        {
            _context.Dispose();
        }

        [Test]
        public void Register_AddsUser()
        {
            var dto = new AuthRegisterDto
            {
                Username = "test",
                Password = "123",
                Role = "Admin"
            };

            _service.Register(dto);

            Assert.That(_context.Users.Count(), Is.EqualTo(1));
        }

        [Test]
        public void Login_ReturnsToken()
        {
            var user = new AppUser
            {
                Username = "test",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("123"),
                Role = "Admin",
                CreatedAt = DateTime.Now
            };

            _context.Users.Add(user);
            _context.SaveChanges();

            var result = _service.Login(new AuthRequestDto
            {
                Username = "test",
                Password = "123"
            });

            Assert.That(result.Token, Is.Not.Null);
        }
    }
}