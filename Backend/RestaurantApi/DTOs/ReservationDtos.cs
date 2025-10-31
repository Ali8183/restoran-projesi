using System.Text.Json.Serialization;

namespace RestaurantApi.DTOs;
public record CreateReservationDto(
    [property: JsonPropertyName("userId")] int UserId, 
    [property: JsonPropertyName("customerName")] string CustomerName, 
    [property: JsonPropertyName("reservationDate")] DateTime ReservationDate, 
    [property: JsonPropertyName("numberOfGuests")] int NumberOfGuests
);
public record UpdateReservationDto(
    [property: JsonPropertyName("reservationDate")] DateTime ReservationDate, 
    [property: JsonPropertyName("numberOfGuests")] int NumberOfGuests
);