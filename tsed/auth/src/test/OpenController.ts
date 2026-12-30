import { Controller } from '@tsed/di';
import { Get } from '@tsed/schema';
import { TEST_METHOD } from '@radoslavirha/auth/testing';
import { Anonymous, Authenticate, RequireRoles } from '../decorators.js';

@Controller('/open')
@Authenticate(TEST_METHOD)
@RequireRoles('orders.reader')
export class OpenController {
    @Get('/free')
    @Anonymous()
    free(): string {
        return 'free';
    }
}

