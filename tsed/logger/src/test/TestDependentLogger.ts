import { Injectable } from '@tsed/di';
import { LogLevel } from '@radoslavirha/logger';

import { Logger } from '../Logger.js';

/** A plain injectable, standing in for an API's `ConfigService`. */
@Injectable()
export class TestLoggerDependency {
    public readonly level = LogLevel.DEBUG;
}

/**
 * A `Logger` subclass with a class-typed constructor dependency, like an API's
 * `LoggerProvider(configService)`. It must receive that dependency, not the options
 * slot declared on `Logger`.
 */
@Injectable()
export class TestDependentLogger extends Logger {
    public constructor(public readonly dependency: TestLoggerDependency) {
        super({ level: dependency.level });
    }
}
