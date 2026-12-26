import { CommonUtils } from '@radoslavirha/utils';
import { Controller } from '@tsed/di';
import { BodyParams } from '@tsed/platform-params';
import { Optional, Post, Property, Required } from '@tsed/schema';

class TestStrictModel {
    @Required()
    public name!: string;
}

class TestLooseModel {
    @Property()
    public name?: string;
}

type Received = { received: boolean };

const received = (body: unknown): Received => ({ received: !CommonUtils.isUndefined(body) });

/**
 * A new class on each call: the required default is written to the metadata of the class, and a second server with
 * other settings would find it there.
 */
export function createRequiredBodyController(): new () => object {
    class TestBaseController {
        @Post('/inherited')
        public inherited(@BodyParams() body: TestLooseModel): Received {
            return received(body);
        }
    }

    @Controller('/body')
    class TestRequiredBodyController extends TestBaseController {
        @Post('/strict-model')
        public strictModel(@BodyParams() body: TestStrictModel): Received {
            return received(body);
        }

        @Post('/loose-model')
        public looseModel(@BodyParams() body: TestLooseModel): Received {
            return received(body);
        }

        @Post('/list')
        public list(@BodyParams(TestLooseModel) body: TestLooseModel[]): Received {
            return received(body);
        }

        @Post('/declared')
        public declared(@BodyParams() @Required() body: TestLooseModel): Received {
            return received(body);
        }

        @Post('/optional')
        public optional(@BodyParams() @Optional() body?: TestLooseModel): Received {
            return received(body);
        }

        @Post('/unknown')
        public unknown(@BodyParams() body: unknown): Received {
            return received(body);
        }

        @Post('/object')
        public object(@BodyParams() body: object): Received {
            return received(body);
        }

        @Post('/field')
        public field(@BodyParams('name') name: TestLooseModel): Received {
            return received(name);
        }
    }

    return TestRequiredBodyController;
}
