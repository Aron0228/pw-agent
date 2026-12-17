import {inject} from '@loopback/core';
import {get, HttpErrors, response} from '@loopback/rest';
import {ReadinessService} from '../services/readiness.service';

export class HealthController {
  constructor(
    @inject('services.ReadinessService') private readonly readiness: Pick<ReadinessService, 'check'>,
  ) {}

  @get('/api/health')
  @response(200, {description: 'API, PostgreSQL and Redis are available'})
  @response(503, {description: 'A required dependency is unavailable'})
  async health() {
    try {
      return await this.readiness.check();
    } catch {
      throw new HttpErrors.ServiceUnavailable('A required service is unavailable');
    }
  }
}
