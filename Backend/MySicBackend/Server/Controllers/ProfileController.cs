using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Server.Services;
using Server.DTOs;
using Server_db;
using System.Security.Claims;

namespace Server.Controllers
{
    [ApiController]
    [Route("api/profile")]
    public class ProfileController : Controller
    {
        private readonly Db _context;

        private readonly TokenService _tokenService;
        private readonly IConfiguration _configuration;

        public ProfileController(Db context, TokenService tokenService, IConfiguration configuration)
        {
            _context = context;
            _tokenService = tokenService;
            _configuration = configuration;
        }


        [HttpGet("me")]
        [Authorize]
        public async Task<IActionResult> GetMe()
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                if (string.IsNullOrEmpty(userId))
                {
                    return Unauthorized();
                }
                Guid parsedId = Guid.Parse(userId);

                var user = await _context.Users.Where(u => u.Id == parsedId).Select(u => new PersonalProfileDTO
                {
                    Id = u.Id,
                    Name = u.Name,
                    Surname = u.Surname,
                    LastName = u.LastName,
                    Email = u.Email,
                    Role = u.Role,
                    PhoneNumber = u.PhoneNumber,
                    CreatedAt = u.CreatedAt
                }).FirstOrDefaultAsync();

                if (user == null)
                {
                    return NotFound();
                }
                return Ok(user);
            }
            catch (Exception ex)
            {
                return BadRequest();
            }
        }

    }
}
