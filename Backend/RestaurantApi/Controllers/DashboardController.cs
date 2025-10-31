using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RestaurantApi.Data;
using RestaurantApi.DTOs;

namespace RestaurantApi.Controllers;

[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly AppDbContext _context;

    public DashboardController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("stats")]
    public async Task<ActionResult<DashboardStatsDto>> GetStats()
    {
        var pendingOrders = await _context.Orders.CountAsync(o => o.Status == "Pending");
        
        var today = DateTime.UtcNow.Date;
        var todaysReservations = await _context.Reservations.CountAsync(r => r.ReservationDate.Date == today);
        
        var totalMenuItems = await _context.MenuItems.CountAsync();
        
        // Sadece onaylanmış (Confirmed) siparişlerin gelirini topla
        var totalRevenue = await _context.Orders
            .Where(o => o.Status == "Confirmed")
            .SumAsync(o => o.TotalPrice);

        var stats = new DashboardStatsDto(pendingOrders, todaysReservations, totalMenuItems, totalRevenue);

        return Ok(stats);
    }
}