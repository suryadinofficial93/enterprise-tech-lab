namespace EnterpriseTechLab.Api.Models;

public sealed record HealthResponse(
    string ApplicationName,
    string Status,
    DateTimeOffset ServerTimestamp,
    string Version);
