import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HealthCheckState, HealthStatus } from './models/health-status';
import { HealthApiService } from './services/health-api.service';

@Component({
  selector: 'app-root',
  imports: [DatePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  private readonly healthApi = inject(HealthApiService);

  health: HealthStatus | null = null;
  state: HealthCheckState = 'loading';
  lastCheckAt: Date | null = null;
  responseTimeMs: number | null = null;
  errorMessage = '';

  get isRefreshing(): boolean {
    return this.state === 'loading';
  }

  ngOnInit(): void {
    this.refreshHealth();
  }

  refreshHealth(): void {
    this.state = 'loading';
    this.errorMessage = '';
    const startedAt = performance.now();

    this.healthApi.checkHealth().subscribe({
      next: (data) => {
        this.health = data;
        this.responseTimeMs = Math.round(performance.now() - startedAt);
        this.state = data.status.toLowerCase() === 'healthy' ? 'healthy' : 'unhealthy';
        this.lastCheckAt = new Date();
        this.errorMessage = this.state === 'unhealthy'
          ? 'The API responded but reports that the service is unhealthy.'
          : '';
      },
      error: () => {
        this.state = 'unhealthy';
        this.health = null;
        this.responseTimeMs = null;
        this.lastCheckAt = new Date();
        this.errorMessage = 'We couldn’t reach the health API. Check that the backend is running, then try again.';
      },
    });
  }
}
