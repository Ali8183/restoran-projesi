using System.Text.Json.Serialization;

namespace RestaurantApi.DTOs;

public record CreateOrderDto(
    [property: JsonPropertyName("userId")] int UserId, 
    [property: JsonPropertyName("orderItems")] List<OrderItemDto> OrderItems
);

public record OrderItemDto(
    [property: JsonPropertyName("menuItemId")] int MenuItemId, 
    [property: JsonPropertyName("quantity")] int Quantity
);