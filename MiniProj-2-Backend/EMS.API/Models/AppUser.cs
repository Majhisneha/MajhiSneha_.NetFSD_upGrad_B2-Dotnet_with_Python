using System.ComponentModel.DataAnnotations.Schema;

namespace EMS.API.Models
{
    public class AppUser
    {
        public int Id { get; set; }
        public required string Username { get; set; }
        public required string PasswordHash { get; set; }
        public required string Role { get; set; }

        // ADDED: This fixes the CS0117 errors in AppDbContext.cs
        public DateTime CreatedAt { get; set; }
    }
}