import { Controller } from '@tsed/di';
import { Get } from '@tsed/schema';
import { TEST_METHOD } from '@radoslavirha/auth/testing';
import { Authenticate, RequireRoles } from '../decorators.js';

@Controller('/roled')
@Authenticate(TEST_METHOD)
@RequireRoles('orders.reader')
export class RoledController {
    @Get('/')
    read(): string {
        return 'read';
    }

    @Get('/admin-only')
    @RequireRoles('orders.admin')
    adminOnly(): string {
        return 'admin';
    }

    @Get('/either')
    @RequireRoles('orders.admin', 'orders.editor')
    either(): string {
        return 'either';
    }
}

