export interface HealthStatus {
  applicationName: string;
  status: 'Healthy' | 'Unhealthy' | string;
  serverTimestamp: string;
  version: string;
}

export type HealthCheckState = 'loading' | 'healthy' | 'unhealthy';
