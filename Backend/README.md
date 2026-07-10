# GhaithAI — Backend

The backend of GhaithAI is built with **ASP.NET Core 8** following **Clean Architecture**. It provides RESTful APIs, SignalR hubs for real-time communication, and integrates with AssemblyAI, Langflow, and Stripe.

## Prerequisites

- [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads) (2019 or later)

## Configuration (`appsettings.json`)

The backend relies on several third-party services. Update the `appsettings.json` file in `GhaithAI.API/GhaithAI.API/` with your credentials:

- **Database**: Update `DefaultConnection` to point to your local SQL Server instance.
- **JWT**: Update `SecretKey` (must be at least 32 characters).
- **Langflow (Chat)**: Requires `BaseUrl`, `FlowId`, and `ApiKey`.
- **Langflow (Report)**: Requires `BaseUrl`, `FlowId`, `ApiKey`, and node IDs for the multi-LLM pipeline.
- **MailSettings**: Gmail SMTP settings. (Requires an App Password).
- **Stripe**: Update `SecretKey` with your Stripe test key.
- **AssemblyAI**: Update `ApiKey` with your AssemblyAI token.

## Getting Started

1. **Restore dependencies**:
   ```bash
   cd GhaithAI.API/GhaithAI.API
   dotnet restore
   ```

2. **Apply Entity Framework Migrations**:
   The project uses EF Core Code-First migrations. Run the following command to create the database (`GhaithAI_DB`):
   ```bash
   dotnet ef database update --project ../GaithAI.Infrastructure --startup-project .
   ```
   *Alternatively, if using Visual Studio's Package Manager Console, set the Default Project to `GaithAI.Infrastructure` and the Startup Project to `GhaithAI.API` and run `Update-Database`.*

3. **Run the API**:
   ```bash
   dotnet run
   ```
   The API will start (typically on `https://localhost:7119` or `http://localhost:5266`). You can access the Swagger UI at `/swagger`.

## Project Structure

- **GaithAI.API**: Controllers, SignalR Hubs, Middlewares, and dependency injection registration.
- **GaithAI.Application**: Business logic (Services), DTOs, AutoMapper profiles, and AI integration clients.
- **GaithAI.Domain**: Entities, Enums, Interfaces, and Custom Exceptions.
- **GaithAI.Infrastructure**: DbContext, Repositories, Unit of Work, and Seeders.
