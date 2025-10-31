using System.Text.Json.Serialization;

namespace RestaurantApi.DTOs;

public record UserRegisterDto(
    [property: JsonPropertyName("email")] string Email, 
    [property: JsonPropertyName("password")] string Password
);

public record UserLoginDto(
    [property: JsonPropertyName("email")] string Email, 
    [property: JsonPropertyName("password")] string Password
);

public record UserLoginResponseDto(
    [property: JsonPropertyName("id")] int Id, 
    [property: JsonPropertyName("email")] string Email, 
    [property: JsonPropertyName("role")] string Role, 
    [property: JsonPropertyName("token")] string Token
);