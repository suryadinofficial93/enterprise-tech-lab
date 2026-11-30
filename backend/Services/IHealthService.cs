using EnterpriseTechLab.Api.Models;

namespace EnterpriseTechLab.Api.Services;

public interface IHealthService
{
    HealthResponse GetHealth();
}
