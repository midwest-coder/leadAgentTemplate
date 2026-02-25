---
name: Next.js + Jest Mocking Patterns
description: Explains how to polyfill Next.js Request/Response and Firebase `adminDb` inside a node-based ts-jest test environment.
---

# Next.js 14 API Route Mocking with Jest

When testing Next.js 14 App Router API handlers (`app/api/*/route.ts`), the edge-runtime uses specialized Request/Response abstractions that crash Node JS testing environments like Jest/JSDOM. 

## 1. NextRequest & NextResponse Polyfills

Next.js `NextResponse.json()` internally attempts to read the `headers` and evaluate cookies (`getSetCookie`). To prevent `TypeError: res.json is not a function`, polyfill `Request` and `Response` with mock classes in `setupTests.ts` (or `jest.setup.ts`):

```typescript
class MockHeaders {
    append() { }
    delete() { }
    get() { return null; }
    has() { return false; }
    set() { }
    forEach() { }
    entries(): any { return [][Symbol.iterator](); }
    keys(): any { return [][Symbol.iterator](); }
    values(): any { return [][Symbol.iterator](); }
    getSetCookie() { return []; }
}

class MockRequest {
    url: string;
    method: string;
    headers = new MockHeaders();

    constructor(input: string | Request, init?: RequestInit) {
        this.url = typeof input === 'string' ? input : (input as any).url;
        this.method = init?.method || 'GET';
    }
}

class MockResponse {
    headers = new MockHeaders();
    bodyText: string = "";
    status: number = 200;

    constructor(body?: BodyInit | null, init?: ResponseInit) {
        this.bodyText = body as string || "";
        if (init && init.status) this.status = init.status;
    }

    static json(data: any, init?: ResponseInit) {
        return new MockResponse(JSON.stringify(data), init);
    }

    async json() {
        return this.bodyText ? JSON.parse(this.bodyText) : null;
    }
}

// Bind to globals
if (typeof global.Request === 'undefined') global.Request = MockRequest as any;
if (typeof global.Response === 'undefined') global.Response = MockResponse as any;

// Mock next/server directly
jest.mock('next/server', () => ({
    NextResponse: {
        json: (data: any, init?: ResponseInit) => new MockResponse(JSON.stringify(data), init),
    },
    NextRequest: MockRequest,
}));
```

## 2. Firebase Admin SDK Mocking

Often, you must bypass the Firebase emulator in unit/integration tests to stop Jest from timing out connecting to a local port when utilizing `@repo/database`.

```typescript
jest.mock('@repo/database', () => {
    const mockDoc = {
        ref: {
            update: jest.fn().mockResolvedValue(true),
            get: jest.fn().mockResolvedValue({
                exists: true,
                data: () => ({ /* stub data */ })
            })
        },
        data: () => ({ /* stub data */ }),
        id: 'mock-doc-id'
    };

    const mockQuery = {
        where: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        startAfter: jest.fn().mockReturnThis(),
        get: jest.fn().mockResolvedValue({
            empty: false,
            docs: [mockDoc]
        })
    };

    return {
        adminDb: {
            batch: jest.fn(() => ({
                set: jest.fn(),
                delete: jest.fn(),
                update: jest.fn(),
                commit: jest.fn().mockResolvedValue(true)
            })),
            collection: jest.fn(() => mockQuery)
        }
    };
});
```
