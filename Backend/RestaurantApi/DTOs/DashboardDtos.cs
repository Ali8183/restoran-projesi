using System.Text.Json.Serialization;

namespace RestaurantApi.DTOs;

public record DashboardStatsDto(
    [property: JsonPropertyName("pendingOrders")] int PendingOrders,
    [property: JsonPropertyName("todaysReservations")] int TodaysReservations,
    [property: JsonPropertyName("totalMenuItems")] int TotalMenuItems,
    [property: JsonPropertyName("totalRevenue")] decimal TotalRevenue
);