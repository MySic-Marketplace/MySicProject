using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Server.DTOs;
using Server.Models;
using Server.Services;
using Server_db;
using System.Security.Claims;
namespace Server.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : Controller
    {
        private readonly Db _context;

        private readonly TokenService _tokenService;
        private readonly IConfiguration _configuration;

        public AuthController(Db context, TokenService tokenService, IConfiguration configuration)
        {
            _context = context;
            _tokenService = tokenService;
            _configuration = configuration;
        }

        [HttpPost("register")]
        [AllowAnonymous]
        public async Task<IActionResult> Register([FromBody] RegisterDto user)
        {
            try
            {
                var existingUser = await _context.Users.AnyAsync(u => u.Email == user.Email.Trim().ToLower());
                if (existingUser)
                {
                    return BadRequest("Такой пользователь уже зарегистрирован");
                }
                else
                {
                    user.Name = user.Name?.Trim() ?? string.Empty;
                    user.Surname = user.Surname?.Trim() ?? string.Empty;
                    if (user.LastName != null)
                    {
                        user.LastName = user.LastName?.Trim() ?? string.Empty;
                    }
                    else
                    {
                        user.LastName = string.Empty;
                    }
                    user.Password = user.Password?.Trim() ?? string.Empty;
                    user.Email = user.Email?.Trim().ToLower() ?? string.Empty;
                    ModelState.Clear();
                    if (!TryValidateModel(user))
                    {
                        return BadRequest(ModelState);
                    }

                    var password = BCrypt.Net.BCrypt.HashPassword(user.Password);

                    User newUser = new User(user.Name, user.Surname, user.LastName, user.Email, password, "User", null);
                    var accessToken = _tokenService.GenerateAccessToken(newUser);
                    var refreshToken = _tokenService.GenerateRefreshToken();

                    newUser.RefreshToken = refreshToken;
                    newUser.RefreshTokenExpiryTime = DateTime.UtcNow.AddDays(int.Parse(_configuration["Jwt:RefreshTokenExpirationDays"]!));

                    await _context.Users.AddAsync(newUser);
                    await _context.SaveChangesAsync();
                    return Ok(new { AccessToken = accessToken, RefreshToken = refreshToken });
                }
            }
            catch (Exception ex)
            {
                return BadRequest();
            }
        }

        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login([FromBody] LoginDto user)
        {
            try
            {
                var existingUser = await _context.Users.FirstOrDefaultAsync(u => u.Email == user.Email.Trim().ToLower());
                if (existingUser == null)
                {
                    return BadRequest("Неправильный email или пароль");
                }
                if (!BCrypt.Net.BCrypt.Verify(user.Password, existingUser.PasswordHash))
                {
                    return BadRequest("Неправильный email или пароль");
                }

                var accessToken = _tokenService.GenerateAccessToken(existingUser);
                var refreshToken = _tokenService.GenerateRefreshToken();

                existingUser.RefreshToken = refreshToken;
                existingUser.RefreshTokenExpiryTime = DateTime.UtcNow.AddDays(int.Parse(_configuration["Jwt:RefreshTokenExpirationDays"]!));

                await _context.SaveChangesAsync();
                return Ok(new { AccessToken = accessToken, RefreshToken = refreshToken });

            }
            catch (Exception ex)
            {
                return BadRequest();
            }
        }

        [HttpPost("refresh")]
        public async Task<IActionResult> Refresh([FromBody] TokenResponse tokenModel)
        {
            var principal = _tokenService.GetPrincipalFromExpiredToken(tokenModel.AccessToken);
            var email = principal?.FindFirstValue(ClaimTypes.Email);

            if (email == null) return BadRequest("Некорректный токен");

            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == email);

            if (user == null || user.RefreshToken != tokenModel.RefreshToken || user.RefreshTokenExpiryTime <= DateTime.UtcNow)
            {
                return Unauthorized("Невалидный или просроченный refresh token");
            }

            var newAccessToken = _tokenService.GenerateAccessToken(user);
            var newRefreshToken = _tokenService.GenerateRefreshToken();

            user.RefreshToken = newRefreshToken;
            user.RefreshTokenExpiryTime = DateTime.UtcNow.AddDays(int.Parse(_configuration["Jwt:RefreshTokenExpirationDays"]!));
            
            await _context.SaveChangesAsync();

            return Ok(new { AccessToken = newAccessToken, RefreshToken = newRefreshToken });
        }
    }
}
