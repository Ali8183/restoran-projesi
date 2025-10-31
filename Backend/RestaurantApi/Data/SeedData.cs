using Microsoft.EntityFrameworkCore;
using RestaurantApi.Models;

namespace RestaurantApi.Data;

public static class SeedData
{
    public static void Initialize(IServiceProvider serviceProvider)
    {
        using (var context = new AppDbContext(
            serviceProvider.GetRequiredService<DbContextOptions<AppDbContext>>()))
        {
            context.Database.EnsureCreated();

            // Admin kullanıcısı var mı?
            if (!context.Users.Any(u => u.Role == "Admin"))
            {
                //Şifreyi BCrypt ile hash'leyerek ekliyoruz.
                context.Users.Add(new User 
                { 
                    Email = "admin@test.com", 
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"), // Düz metin yerine hash'lenmiş hali
                    Role = "Admin" 
                });
            }

            // Menü öğeleri var mı?
            if (!context.MenuItems.Any())
            {
                context.MenuItems.AddRange(
                    new MenuItem { Name = "Mercimek Çorbası", Description = "Geleneksel lezzet", Price = 45.00m, Category = "Çorba",ImageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLvwsMnTe3X8DBGIIWw7M-rAlf19osq1CJOQ&s" },
                    new MenuItem { Name = "Adana Kebap", Description = "Acılı, özel baharatlı", Price = 180.00m, Category = "Ana Yemek",ImageUrl = "https://saraylidoner.com/wp-content/uploads/2021/09/adana.jpg"  },
                    new MenuItem { Name = "Izgara Köfte", Description = "Dana etinden, pilav ve salata ile", Price = 160.00m, Category = "Ana Yemek",ImageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiH3n1J5GRJ3kaUvQFbaxQZNsgncfnJ2y9JA&s"  },
                    new MenuItem { Name = "Çoban Salata", Description = "Taze sebzelerle", Price = 60.00m, Category = "Salata",ImageUrl = "https://i.lezzet.com.tr/images-xxlarge/coban-salatasi-tarifi-cec37fc1-f5b6-4152-bc70-95f4eaa5ce2c"  },
                    new MenuItem { Name = "Baklava", Description = "Fıstıklı, şerbetli", Price = 80.00m, Category = "Tatlı",ImageUrl = "https://www.hacibozanogullari.com.tr/fistikli-baklava-245-16-B.jpg"  },
                    new MenuItem { Name = "Kola", Description = "Soğuk içecek", Price = 30.00m, Category = "İçecek",ImageUrl = "https://sariyericecek.com.tr/public/images/products/Sar%C4%B1yer-Kola-New-330.webp"  }
                );
            }

            context.SaveChanges();
        }
    }
}