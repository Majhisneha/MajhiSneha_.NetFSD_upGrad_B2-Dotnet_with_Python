namespace EMS.API.DTOs
{
    public class AuthRegisterDto
    {
        public required string Username { get; set; }
        public required string Password { get; set; }
        public required string Role { get; set; }
    }
}