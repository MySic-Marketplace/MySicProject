namespace Server.DTOs
{
    public class PersonalProfileDTO
    {
        public Guid Id { get; set; }
        public string Name { get; set; }

        public string Surname { get; set; }

        public string? LastName { get; set; }

        public string Email { get; set; }

        public string Role { get; set; }

        public string? PhoneNumber { get; set; }

        public DateTime CreatedAt { get; set; }
    }
}
