using Microsoft.AspNetCore.Mvc;
using EMS.API.Services;
using EMS.API.DTOs;
using Microsoft.AspNetCore.Authorization;

namespace EMS.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AuthService _authService;

        public AuthController(AuthService authService)
        {
            _authService = authService;
        }

        // 🔐 LOGIN
        [HttpPost("login")]
        [AllowAnonymous]
        public IActionResult Login(AuthRequestDto dto)
        {
            try
            {
                var result = _authService.Login(dto);

                return Ok(new
                {
                    success = true,
                    username = result.Username,
                    role = result.Role,
                    token = result.Token,
                    message = "Login successful"
                });
            }
            catch
            {
                return Unauthorized(new
                {
                    success = false,
                    message = "Invalid username or password"
                }); // ✅ 401
            }
        }

        // 📝 REGISTER
        [HttpPost("register")]
        [AllowAnonymous]
        public IActionResult Register(AuthRegisterDto dto)
        {
            try
            {
                _authService.Register(dto);

                return Ok(new
                {
                    success = true,
                    message = "User registered successfully"
                });
            }
            catch (Exception ex)
            {
                return Conflict(new
                {
                    success = false,
                    message = ex.Message
                }); // ✅ 409
            }
        }
    }
}