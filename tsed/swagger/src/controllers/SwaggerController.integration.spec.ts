import { BaseServer, ServerConfiguration } from '@radoslavirha/tsed-platform';
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { PlatformTest } from '@tsed/platform-http/testing';
import { minify } from 'html-minifier-terser';
import SuperTest from 'supertest';
import { build } from 'tsdown';
import { describe, beforeEach, afterEach, expect, it, vi } from 'vitest';
import { SwaggerController } from './SwaggerController.js';
import { APIInformation } from '@radoslavirha/tsed-configuration';

const consoleLike = console as unknown as { _stdout: NodeJS.WriteStream; _stderr: NodeJS.WriteStream };

describe('SwaggerController', () => {
    let request: SuperTest.Agent;

    beforeEach(() => {
        vi.spyOn(consoleLike._stdout, 'write').mockImplementation(() => true);
        vi.spyOn(consoleLike._stderr, 'write').mockImplementation(() => true);
    });

    afterEach(PlatformTest.reset);
    afterEach(() => vi.restoreAllMocks());

    it('Should call GET /', async () => {
        await PlatformTest.bootstrap(BaseServer, <ServerConfiguration>{
            mount: {
                '/': [SwaggerController]
            },
            swagger: [
                {
                    path: '/v1/docs',
                    doc: 'v1',
                    specVersion: '3.0.3',
                    spec: {
                        info: {
                            title: 'My API - v1',
                            version: '1.0.0',
                            description: 'This is a description of the application.'
                        }
                    }
                },
                {
                    path: '/v2/docs',
                    doc: 'v2',
                    specVersion: '3.0.3',
                    spec: {
                        info: {
                            title: 'My API - v2',
                            version: '1.0.0',
                            description: 'This is a description of the application.'
                        }
                    }
                }
            ],
            api: <APIInformation>{
                service: 'My API',
                version: '1.0.0'
            }
        })();
        request = SuperTest(PlatformTest.callback());

        const response = await request.get('/').set('Host', 'api.example.com');

        const minified = await minify(response.text, { collapseWhitespace: true });

        expect(minified).toContain(`<title>My API 1.0.0</title>`);
        expect(minified).toContain(`<h1>My API 1.0.0</h1>`);
        expect(minified).toContain(`<li><a href="http://api.example.com/v1/docs/"><span>API v1</span> <span>OpenSpec 3.0.3</span></a></li>`);
        expect(minified).toContain(`<li><a href="http://api.example.com/v2/docs/"><span>API v2</span> <span>OpenSpec 3.0.3</span></a></li>`);
        expect(new Set(response.text.match(/\/\/[\w.-]+/g))).toStrictEqual(new Set(['//api.example.com']));
        expect(response.status).toStrictEqual(200);
    });

    it('Should call GET / with set publicURL', async () => {
        await PlatformTest.bootstrap(BaseServer, <ServerConfiguration>{
            mount: {
                '/': [SwaggerController]
            },
            swagger: [
                {
                    path: '/v1/docs',
                    doc: 'v1',
                    specVersion: '3.0.3',
                    spec: {
                        info: {
                            title: 'My API - v1',
                            version: '1.0.0',
                            description: 'This is a description of the application.'
                        }
                    }
                },
                {
                    path: '/v2/docs',
                    doc: 'v2',
                    specVersion: '3.0.3',
                    spec: {
                        info: {
                            title: 'My API - v2',
                            version: '1.0.0',
                            description: 'This is a description of the application.'
                        }
                    }
                }
            ],
            api: <APIInformation>{
                service: 'My API',
                version: '1.0.0',
                publicURL: 'https://api.public-url.com/path'
            }
        })();
        request = SuperTest(PlatformTest.callback());

        const response = await request.get('/').set('Host', 'api.example.com');

        const minified = await minify(response.text, { collapseWhitespace: true });

        expect(minified).toContain(`<title>My API 1.0.0</title>`);
        expect(minified).toContain(`<h1>My API 1.0.0</h1>`);
        expect(minified).toContain(`<li><a href="https://api.public-url.com/path/v1/docs/"><span>API v1</span> <span>OpenSpec 3.0.3</span></a></li>`);
        expect(minified).toContain(`<li><a href="https://api.public-url.com/path/v2/docs/"><span>API v2</span> <span>OpenSpec 3.0.3</span></a></li>`);
        expect(response.status).toStrictEqual(200);
    });

    it('Should not produce a double slash when publicURL ends with a slash', async () => {
        await PlatformTest.bootstrap(BaseServer, <ServerConfiguration>{
            mount: {
                '/': [SwaggerController]
            },
            swagger: [
                {
                    path: '/v1/docs',
                    doc: 'v1',
                    specVersion: '3.0.3',
                    spec: {
                        info: {
                            title: 'My API - v1',
                            version: '1.0.0'
                        }
                    }
                }
            ],
            api: <APIInformation>{
                service: 'My API',
                version: '1.0.0',
                publicURL: 'https://api.public-url.com/path/'
            }
        })();
        request = SuperTest(PlatformTest.callback());

        const response = await request.get('/').set('Host', 'api.example.com');

        const minified = await minify(response.text, { collapseWhitespace: true });

        expect(minified).toContain(`<link rel="icon" href="https://api.public-url.com/path/favicon.ico">`);
        expect(minified).toContain(`<li><a href="https://api.public-url.com/path/v1/docs/"><span>API v1</span> <span>OpenSpec 3.0.3</span></a></li>`);
        expect(response.status).toStrictEqual(200);
    });

    it('Should use the client-facing protocol when x-forwarded-proto has multiple hops', async () => {
        await PlatformTest.bootstrap(BaseServer, <ServerConfiguration>{
            mount: {
                '/': [SwaggerController]
            },
            swagger: [
                {
                    path: '/v1/docs',
                    doc: 'v1',
                    specVersion: '3.0.3',
                    spec: {
                        info: {
                            title: 'My API - v1',
                            version: '1.0.0'
                        }
                    }
                }
            ],
            api: <APIInformation>{
                service: 'My API',
                version: '1.0.0'
            }
        })();
        request = SuperTest(PlatformTest.callback());

        const response = await request.get('/').set('Host', 'api.example.com').set('X-Forwarded-Proto', 'https, http');

        const minified = await minify(response.text, { collapseWhitespace: true });

        expect(minified).toContain(`<link rel="icon" href="https://api.example.com/favicon.ico">`);
        expect(minified).toContain(`<li><a href="https://api.example.com/v1/docs/"><span>API v1</span> <span>OpenSpec 3.0.3</span></a></li>`);
        expect(response.status).toStrictEqual(200);
    });

    it('Should ignore an x-forwarded-proto value that is not http or https', async () => {
        await PlatformTest.bootstrap(BaseServer, <ServerConfiguration>{
            mount: {
                '/': [SwaggerController]
            },
            swagger: [
                {
                    path: '/v1/docs',
                    doc: 'v1',
                    specVersion: '3.0.3',
                    spec: {
                        info: {
                            title: 'My API - v1',
                            version: '1.0.0'
                        }
                    }
                }
            ],
            api: <APIInformation>{
                service: 'My API',
                version: '1.0.0'
            }
        })();
        request = SuperTest(PlatformTest.callback());

        const response = await request.get('/').set('Host', 'api.example.com').set('X-Forwarded-Proto', 'javascript:alert(document.domain)//');

        const minified = await minify(response.text, { collapseWhitespace: true });

        expect(minified).not.toContain('href="javascript:');
        expect(minified).toContain(`<li><a href="http://api.example.com/v1/docs/"><span>API v1</span> <span>OpenSpec 3.0.3</span></a></li>`);
        expect(response.status).toStrictEqual(200);
    });

    it('Should call GET / with the CommonJS build of the controller', async () => {
        // Bundle the current source as CommonJS, so the test does not depend on a possibly stale dist/
        const outDir = mkdtempSync(path.join(process.cwd(), 'node_modules', '.cjs-build-'));
        await build({
            entry: ['src/controllers/SwaggerController.ts'],
            format: 'cjs',
            outDir,
            dts: false,
            clean: false,
            tsconfig: './tsconfig.json',
            deps: { neverBundle: true },
            logLevel: 'silent'
        });
        mkdirSync(path.join(outDir, 'views'));
        copyFileSync('src/controllers/views/swagger.ejs', path.join(outDir, 'views', 'swagger.ejs'));
        const bundle = readdirSync(outDir).find((file) => file.endsWith('.cjs'))!;
        const { SwaggerController: CjsSwaggerController } = createRequire(import.meta.url)(path.join(outDir, bundle));

        await PlatformTest.bootstrap(BaseServer, <ServerConfiguration>{
            mount: {
                '/': [CjsSwaggerController]
            },
            swagger: [
                {
                    path: '/v1/docs',
                    doc: 'v1',
                    specVersion: '3.0.3',
                    spec: {
                        info: {
                            title: 'My API - v1',
                            version: '1.0.0'
                        }
                    }
                }
            ],
            api: <APIInformation>{
                service: 'My API',
                version: '1.0.0'
            }
        })();
        request = SuperTest(PlatformTest.callback());

        const response = await request.get('/').set('Host', 'api.example.com');
        rmSync(outDir, { recursive: true, force: true });

        expect(response.status).toStrictEqual(200);
        expect(response.text).toContain('href="http://api.example.com/v1/docs/"');
    });
});
