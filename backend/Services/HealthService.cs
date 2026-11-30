using System.Reflection;
using EnterpriseTechLab.Api.Models;

namespace EnterpriseTechLab.Api.Services;

public sealed class HealthService : IHealthService
{
    private const string ApplicationName = "Enterprise Tech Lab";

    public HealthResponse GetHealth()
    {
        var version = Assembly.GetExecutingAssembly().GetName().Version?.ToString(3) ?? "1.0.0";

        return new HealthResponse(
            ApplicationName,
            "Healthy",
            DateTimeOffset.UtcNow,
            version);
    }
}
