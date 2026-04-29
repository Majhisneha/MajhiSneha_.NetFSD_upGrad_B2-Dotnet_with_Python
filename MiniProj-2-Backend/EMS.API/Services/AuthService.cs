using EMS.API.Data;
using EMS.API.DTOs;
using EMS.API.Models;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace EMS.API.Services
{
    public class AuthService
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;

        public AuthService(AppDbContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
        }

        // 📝 REGISTER (ROLE IS MANDATORY)
        public void Register(AuthRegisterDto dto)
        {
            // 🔍 Check if user exists
            var existingUser = _context.Users
                .FirstOrDefault(u => u.Username == dto.Username);

            if (existingUser != null)
                throw new Exception("User already exists");

            // ✅ VALIDATE ROLE (MANDATORY)
            var validRoles = new[] { "Admin", "Viewer" };

            var role = validRoles
                .FirstOrDefault(r => r.Equals(dto.Role, StringComparison.OrdinalIgnoreCase));

            if (role == null)
                throw new Exception("Invalid role. Allowed roles: Admin, Viewer");

            // ✅ CREATE USER
            var user = new AppUser
            {
                Username = dto.Username,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                Role = role,
                CreatedAt = DateTime.UtcNow
            };

            _context.Users.Add(user);
            _context.SaveChanges();
        }

        // 🔐 LOGIN
        public AuthResponseDto Login(AuthRequestDto dto)
        {
            var user = _context.Users
                .FirstOrDefault(u => u.Username == dto.Username);

            if (user == null ||
                !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            {
                throw new Exception("Invalid credentials");
            }

            var token = GenerateJwtToken(user);

            return new AuthResponseDto
            {
                Username = user.Username,
                Role = user.Role,
                Token = token
            };
        }

        // 🔑 GENERATE JWT TOKEN
        private string GenerateJwtToken(AppUser user)
        {
            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_config["Jwt:Key"])
            );

            var creds = new SigningCredentials(
                key, SecurityAlgorithms.HmacSha256
            );

            // ✅ EXPIRY FROM CONFIG
            var expiryHours = double.Parse(
                _config["Jwt:ExpiryHours"] ?? "8"
            );

            // ✅ CLAIMS (INCLUDING userId)
            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()), // userId
                new Claim(ClaimTypes.Name, user.Username),
                new Claim(ClaimTypes.Role, user.Role)
            };

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddHours(expiryHours),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}