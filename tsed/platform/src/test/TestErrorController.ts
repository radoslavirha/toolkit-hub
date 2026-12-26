import { Controller } from '@tsed/di';
import { BadGateway, NotFound } from '@tsed/exceptions';
import { BodyParams, PathParams } from '@tsed/platform-params';
import { CollectionOf, DiscriminatorKey, DiscriminatorValue, Enum, Get, OneOf, Post, Property } from '@tsed/schema';
import createHttpError from 'http-errors';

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

    /** `http-errors` itself refuses some of the values, so they are set afterwards. */
    @Get('/http-errors/:status')
    public httpErrors(@PathParams('status') status: number): void {
        throw Object.assign(createHttpError(500, 'broken inside'), { status, statusCode: status });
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

    @Get('/inner-list')
    public innerList(): void {
        throw new BadGateway('x', new AggregateError([{ code: 'ECONNREFUSED', address: 'hidden' }], 'y'));
    }

    @Get('/own-list')
    public ownList(): void {
        const error = new BadGateway('x', new AggregateError([{ address: 'hidden' }], 'y'));
        error.errors = [{ message: 'first' }, { message: 'second' }];
        throw error;
    }

    @Get('/inner-headers')
    public innerHeaders(): void {
        const inner = Object.assign(new Error('y'), { headers: { 'x-upstream': 'hidden', 'x-reason': 'hidden' } });
        throw new BadGateway('x', inner).setHeader('x-reason', 'own');
    }

    /** As Express answers a range that a file does not have. */
    @Get('/range')
    public range(): void {
        throw createHttpError(416, { headers: { 'Content-Range': 'bytes */10' } });
    }

    /** As an HTTP client reports the answer of an upstream. */
    @Get('/upstream')
    public upstream(): void {
        throw Object.assign(new Error('x'), { statusCode: 401, headers: { 'set-cookie': 'hidden', 'x-upstream': 'hidden' } });
    }

    @Post('/body')
    public body(@BodyParams() body: ErrorBody): ErrorBody {
        return body;
    }
}
