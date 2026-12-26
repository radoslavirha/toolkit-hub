import { Controller } from '@tsed/di';
import { Conflict } from '@tsed/exceptions';
import { CollectionOf, Get, Groups, Ignore, Name, Property, Required, Returns } from '@tsed/schema';

export class TestDocument {
    @Required()
    public content!: string;

    @Name('revision')
    public version?: string;

    @Ignore()
    public secret?: string;
}

const DOCUMENT = { content: 'text', version: 'v2', secret: 'hidden' };

export class TestDocumentConflict extends Conflict {
    @Required()
    public data: TestDocument;

    public constructor(data: TestDocument, origin?: Error) {
        super('changed', origin);
        this.data = data;
    }
}

class TestInheritedConflict extends TestDocumentConflict {}

class TestListConflict extends Conflict {
    @CollectionOf(TestDocument)
    public data = [DOCUMENT];
}

class TestGroupsDocument {
    @Required()
    public content!: string;

    @Groups('internal')
    public note?: string;
}

export class TestGroupsConflict extends Conflict {
    @Required()
    public data: TestGroupsDocument = { content: 'text', note: 'hidden' };
}

class TestEmptyConflict extends Conflict {
    @Property(TestDocument)
    public data?: TestDocument;
}

@Controller('/data')
export class TestDataController {
    @Get('/instance')
    @Returns(TestDocumentConflict.STATUS, TestDocumentConflict)
    public instance(): void {
        throw new TestDocumentConflict(Object.assign(new TestDocument(), DOCUMENT));
    }

    @Get('/literal')
    public literal(): void {
        throw new TestDocumentConflict(DOCUMENT);
    }

    @Get('/inherited')
    public inherited(): void {
        throw new TestInheritedConflict(DOCUMENT);
    }

    @Get('/list')
    public list(): void {
        throw new TestListConflict('changed');
    }

    @Get('/groups')
    @(Returns(TestGroupsConflict.STATUS, TestGroupsConflict).Groups('public'))
    public groups(): void {
        throw new TestGroupsConflict('changed');
    }

    @Get('/undeclared')
    public undeclared(): void {
        throw Object.assign(new Conflict('changed'), { data: { count: 0 } });
    }

    @Get('/empty')
    public empty(): void {
        throw new TestEmptyConflict('changed');
    }

    @Get('/origin')
    public origin(): void {
        throw new Conflict('changed', Object.assign(new Error('inner'), { data: 'hidden' }));
    }
}
