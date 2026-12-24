# Restaurant management system
A React and TypeScript client backed by an ASP.NET Core 8 API. Customers can explore menu items, place orders and make reservations. The dashboard has its own API controller.

## Follow an order through the code
1. Start with the [React client](Frontend/src) to see the customer-facing flow.
2. Inspect [OrderController](Backend/RestaurantApi/Controllers/OrderController.cs) for the request handling and [OrderItem](Backend/RestaurantApi/Models/OrderItem.cs) for the line items.
3. See [AppDbContext](Backend/RestaurantApi/Data/AppDbContext.cs) for the Entity Framework Core mapping to SQL Server.

## Local development
Use the .NET 8 SDK, EF Core CLI, a development SQL Server instance and Node.js with npm. In the API directory, set environment variables `ConnectionStrings__DefaultConnection`, `Jwt__Issuer`, `Jwt__Audience` and `Jwt__Key` with your own development values. Keep credentials outside version control.

```sh
cd Backend/RestaurantApi
dotnet restore
dotnet ef database update
dotnet run
```

Use the development Swagger page at the API host under `/swagger` to check the menu endpoint. Then open a second terminal at the repository root.

```sh
cd Frontend
npm install
npm run dev
```

Match the client API URL and the allowed CORS origin in [Program.cs](Backend/RestaurantApi/Program.cs) to the ports printed by each server. Use a disposable local database for sample orders.
