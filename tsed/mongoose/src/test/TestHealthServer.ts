import { HealthController } from '@radoslavirha/tsed-health';
import { Configuration } from '@tsed/di';
import '@tsed/mongoose';
import '@tsed/platform-express';
import '../health.js';

/**
 * Ts.ED server for the integration spec of the health check.
 *
 * `TestContainersMongo.create(TestHealthServer)` supplies the `mongoose` connection
 * settings, so none are declared here — the point is to exercise a *real* connection and
 * watch `readyState` respond to it.
 *
 * The bare `../health.js` import is what registers `MongoHealthCheck` under
 * `HEALTH_CHECKS`; the decorator runs on module load.
 */
@Configuration({
    mount: {
        '/': [HealthController]
    },
    logger: {
        level: 'off'
    }
})
export class TestHealthServer {}
