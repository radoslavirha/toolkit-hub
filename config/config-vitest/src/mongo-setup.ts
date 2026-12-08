import { MongoDBContainer, type StartedMongoDBContainer } from '@testcontainers/mongodb';

/**
 * MongoDB image started when `MONGO_TEST_IMAGE` is not set. Matches the major version
 * production runs.
 */
export const DEFAULT_MONGO_IMAGE = 'mongo:8.2';

/**
 * Environment variable that overrides {@link DEFAULT_MONGO_IMAGE}, e.g. `MONGO_TEST_IMAGE=mongo:8.0`.
 */
export const MONGO_TEST_IMAGE_ENV = 'MONGO_TEST_IMAGE';

/**
 * Environment variable the connection string is written to. Same name as
 * `@tsed/testcontainers-mongo/vitest/setup`, so `TestContainersMongo` helpers keep working.
 */
export const MONGO_URL_ENV = 'MONGO_URL';

let container: StartedMongoDBContainer | undefined;

/**
 * Vitest global setup: starts one MongoDB container for the whole run and writes its
 * connection string to `process.env.MONGO_URL`, which test workers inherit.
 */
export async function setup(): Promise<void> {
    const image = process.env[MONGO_TEST_IMAGE_ENV] || DEFAULT_MONGO_IMAGE;

    process.stdout.write(`Starting mongo server (${ image })\n`);
    container = await new MongoDBContainer(image).start();
    process.env[MONGO_URL_ENV] = container.getConnectionString();
}

/**
 * Vitest global teardown: stops the container started by {@link setup}.
 */
export async function teardown(): Promise<void> {
    if (container) {
        process.stdout.write('Stopping mongo server\n');
        await container.stop();
        container = undefined;
    }
}
