using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RestaurantApi.Data;
using RestaurantApi.DTOs;
using RestaurantApi.Models;

namespace RestaurantApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrderController : ControllerBase
{
    private readonly AppDbContext _context;

    public OrderController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<IEnumerable<Order>>> GetAllOrders()
    {
        return await _context.Orders
            .Include(o => o.OrderItems)
            .ThenInclude(oi => oi.MenuItem)
            .OrderByDescending(o => o.OrderDate)
            .ToListAsync();
    }

    [HttpGet("user/{userId}")]
    public async Task<ActionResult<IEnumerable<Order>>> GetUserOrders(int userId)
    {
        return await _context.Orders
            .Where(o => o.UserId == userId)
            .Include(o => o.OrderItems)
            .ThenInclude(oi => oi.MenuItem)
            .OrderByDescending(o => o.OrderDate)
            .ToListAsync();
    }

    [HttpPost]
    public async Task<ActionResult<Order>> CreateOrder(CreateOrderDto orderDto)
    {
        var menuItems = await _context.MenuItems
            .Where(m => orderDto.OrderItems.Select(oi => oi.MenuItemId).Contains(m.Id))
            .ToListAsync();

        var newOrder = new Order
        {
            UserId = orderDto.UserId,
            OrderDate = DateTime.UtcNow,
            Status = "Pending"
        };

        decimal totalPrice = 0;
        foreach (var itemDto in orderDto.OrderItems)
        {
            var menuItem = menuItems.First(m => m.Id == itemDto.MenuItemId);
            var orderItem = new OrderItem
            {
                MenuItemId = menuItem.Id,
                Quantity = itemDto.Quantity,
                Price = menuItem.Price // O anki fiyatı kaydet
            };
            totalPrice += orderItem.Price * orderItem.Quantity;
            newOrder.OrderItems.Add(orderItem);
        }

        newOrder.TotalPrice = totalPrice;

        _context.Orders.Add(newOrder);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetAllOrders), new { id = newOrder.Id }, newOrder);
    }

    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateOrderStatus(int id, [FromBody] string status)
    {
        var order = await _context.Orders.FindAsync(id);
        if (order == null)
        {
            return NotFound();
        }

        order.Status = status;
        await _context.SaveChangesAsync();

        return NoContent();
    }
    
    [HttpPut("{id}/cancel")]
    public async Task<IActionResult> CancelOrder(int id)
    {
        var order = await _context.Orders.FindAsync(id);
        if (order == null)
        {
            return NotFound();
        }

        if (order.Status != "Pending")
        {
            return BadRequest("Sadece 'beklemede' olan siparişler iptal edilebilir.");
        }

        order.Status = "Cancelled";
        await _context.SaveChangesAsync();

        return NoContent();
    }
}