using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RestaurantApi.Data;
using RestaurantApi.DTOs;
using RestaurantApi.Models;

namespace RestaurantApi.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ReservationController : ControllerBase
{
    private readonly AppDbContext _context;

    public ReservationController(AppDbContext context)
    {
        _context = context;
    }

    // Tüm rezervasyonları getir (Admin için)
    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<IEnumerable<Reservation>>> GetAllReservations()
    {
        return await _context.Reservations.OrderByDescending(r => r.ReservationDate).ToListAsync();
    }

    // Belirli bir kullanıcıya ait rezervasyonları getir
    [HttpGet("user/{userId}")]
    public async Task<ActionResult<IEnumerable<Reservation>>> GetUserReservations(int userId)
    {
        return await _context.Reservations
            .Where(r => r.UserId == userId)
            .OrderByDescending(r => r.ReservationDate)
            .ToListAsync();
    }

    // Yeni rezervasyon oluştur
    [HttpPost]
    public async Task<ActionResult<Reservation>> CreateReservation(CreateReservationDto reservationDto)
    {
        var reservation = new Reservation
        {
            UserId = reservationDto.UserId,
            CustomerName = reservationDto.CustomerName,
            ReservationDate = reservationDto.ReservationDate,
            NumberOfGuests = reservationDto.NumberOfGuests,
            Status = "Pending"
        };

        _context.Reservations.Add(reservation);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetAllReservations), new { id = reservation.Id }, reservation);
    }

    // Rezervasyon durumunu güncelle (Admin için)
    [HttpPut("{id}/status")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateReservationStatus(int id, [FromBody] string status)
    {
        var reservation = await _context.Reservations.FindAsync(id);
        if (reservation == null)
        {
            return NotFound();
        }

        reservation.Status = status;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateReservation(int id, UpdateReservationDto updateDto)
    {
        var reservation = await _context.Reservations.FindAsync(id);
        if (reservation == null)
        {
            return NotFound();
        }

        if (reservation.Status != "Pending")
        {
            return BadRequest("Sadece 'beklemede' olan rezervasyonlar güncellenebilir.");
        }

        reservation.ReservationDate = updateDto.ReservationDate;
        reservation.NumberOfGuests = updateDto.NumberOfGuests;
        
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpPut("{id}/cancel")]
    public async Task<IActionResult> CancelReservation(int id)
    {
        var reservation = await _context.Reservations.FindAsync(id);
        if (reservation == null)
        {
            return NotFound();
        }
        
        if (reservation.Status != "Pending")
        {
            return BadRequest("Sadece 'beklemede' olan rezervasyonlar iptal edilebilir.");
        }

        reservation.Status = "Cancelled";
        await _context.SaveChangesAsync();
        
        return NoContent();
    }
}