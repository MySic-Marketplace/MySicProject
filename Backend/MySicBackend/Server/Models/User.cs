namespace Server.Models
{
    public class User
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string Name { get; set; }

        public string Surname { get; set; }

        public string? LastName { get; set; }

        public string Email { get; set; }

        public string PasswordHash { get; set; }

        public string Role { get; set; }

        public string? PhoneNumber { get; set; }
        public User(string name, string surname, string? lastName, string email, string passwordHash, string role, string? phoneNumber)
        {
            Name = name;
            Surname = surname;
            LastName = lastName;
            Email = email;
            PasswordHash = passwordHash;
            Role = role;
            PhoneNumber = phoneNumber;
        }

        public string? RefreshToken { get; set; }
        public DateTime? RefreshTokenExpiryTime { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    }

    public class TokenResponse
    {
        public string AccessToken { get; set; } = string.Empty;
        public string RefreshToken { get; set; } = string.Empty;
    }
}
