import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { HealthStatus } from '../models/health-status';

@Injectable({ providedIn: 'root' })
export class HealthApiService {
  private readonly http = inject(HttpClient);
  private readonly healthUrl = environment.healthApiUrl;

  checkHealth(): Observable<HealthStatus> {
    return this.http.get<HealthStatus>(this.healthUrl);
  }
}
