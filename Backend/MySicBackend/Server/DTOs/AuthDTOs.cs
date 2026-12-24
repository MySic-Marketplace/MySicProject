using System.ComponentModel.DataAnnotations;

namespace Server.DTOs
{
    public class RegisterDto
    {
        [Required(ErrorMessage = "Email обязателен")]
        [EmailAddress(ErrorMessage = "Некорректный формат Email")]
        [MaxLength(50, ErrorMessage = "Email не должен превышать 50 символов")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Пароль обязателен")]
        [StringLength(24, MinimumLength = 10, ErrorMessage = "Пароль должен быть от 10 до 24 символов")]
        [RegularExpression(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)\S+$",
            ErrorMessage = "Пароль должен содержать заглавные и строчные латинские буквы, цифры и не иметь пробелов")]
        public string Password { get; set; } = string.Empty;

        [Required]
        [StringLength(25, MinimumLength = 2, ErrorMessage = "Имя должно быть от 2 до 25 символов")]
        [RegularExpression(@"^[a-zA-Zа-яА-ЯёЁіІїЇєЄґҐ]+$", ErrorMessage = "Имя должно содержать только буквы")]
        public string Name { get; set; } = string.Empty;

        [Required]
        [StringLength(25, MinimumLength = 2, ErrorMessage = "Фамилия должна быть от 2 до 25 символов")]
        [RegularExpression(@"^[a-zA-Zа-яА-ЯёЁіІїЇєЄґҐ]+$", ErrorMessage = "Фамилия должно содержать только буквы")]
        public string Surname { get; set; } = string.Empty;


        [StringLength(25, MinimumLength = 2, ErrorMessage = "Отчество должно быть от 2 до 25 символов")]
        [RegularExpression(@"^[a-zA-Zа-яА-ЯёЁіІїЇєЄґҐ]+$", ErrorMessage = "Отчество должно содержать только буквы")]
        public string LastName { get; set; } = string.Empty;
    }

    public class LoginDto
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;
    }

    
}
