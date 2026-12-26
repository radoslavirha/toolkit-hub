import { Controller } from '@tsed/di';
import { NotFound } from '@tsed/exceptions';
import { BodyParams, PathParams } from '@tsed/platform-params';
import { CollectionOf, DiscriminatorKey, DiscriminatorValue, Enum, Get, OneOf, Post, Property } from '@tsed/schema';

/** Ts.ED finds the filter by the name of the class, so a stand-in for the driver's class is enough. */
class MongooseError extends Error {}

class Shape {
    @DiscriminatorKey()
    public kind!: string;
}

@DiscriminatorValue('circle')
class Circle extends Shape {
    @Property()
    public radius?: number;
}

@DiscriminatorValue('square')
class Square extends Shape {
    @Property()
    public side?: number;
}

export class ErrorBody {
    @Property()
    public count?: number;

    @CollectionOf(Number)
    public items?: number[];

    @Enum('RED', 'BLUE')
    public color?: string;

    @OneOf(Circle, Square)
    public shape?: Circle | Square;
}

@Controller('/errors')
export class TestErrorController {
    @Get('/unexpected')
    public unexpected(): void {
        throw new Error('broken inside');
    }

    @Get('/database')
    public database(): void {
        throw new MongooseError('broken inside');
    }

    @Get('/with-status/:status')
    public withStatus(@PathParams('status') status: number): void {
        throw Object.assign(new Error('broken inside'), { status });
    }

    @Get('/text')
    public text(): void {
        throw 'broken inside';
    }

    @Get('/object')
    public object(): void {
        throw { reason: 'broken inside' };
    }

    @Get('/with-data')
    public withData(): void {
        throw Object.assign(new Error('broken inside'), { data: 'broken inside' });
    }

    @Get('/http')
    public http(): void {
        throw new NotFound('x').setHeader('x-reason', 'missing');
    }

    @Post('/body')
    public body(@BodyParams() body: ErrorBody): ErrorBody {
        return body;
    }
}
