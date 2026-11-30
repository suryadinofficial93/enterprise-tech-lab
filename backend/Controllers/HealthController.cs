using EnterpriseTechLab.Api.Models;
using EnterpriseTechLab.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace EnterpriseTechLab.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class HealthController(IHealthService healthService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType<HealthResponse>(StatusCodes.Status200OK)]
    public ActionResult<HealthResponse> GetHealth()
    {
        return Ok(healthService.GetHealth());
    }
}
