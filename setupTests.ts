// MSW installed and scaffolded. ESM transpilation configuration needed for full runtime execution.
// import { setupServer } from 'msw/node';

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
        this.url = typeof input === 'string' ? input : input.url;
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

if (typeof global.Request === 'undefined') {
    global.Request = MockRequest as any;
}
if (typeof global.Response === 'undefined') {
    global.Response = MockResponse as any;
}

// Next.js NextResponse polyfill for Jest edge-runtime crashes
jest.mock('next/server', () => {
    return {
        NextResponse: {
            json: (data: any, init?: ResponseInit) => new MockResponse(JSON.stringify(data), init),
        },
        NextRequest: MockRequest,
    };
});

// export const server = setupServer();
// beforeAll(() => server.listen());
// afterEach(() => server.resetHandlers());
// afterAll(() => server.close());

process.env.NEXT_PUBLIC_FIREBASE_API_KEY = "mock-api-key";
process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN = "mock-domain.firebaseapp.com";
process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = "mock-project-id";
process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET = "mock-bucket.appspot.com";
process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID = "mock-sender-id";
process.env.NEXT_PUBLIC_FIREBASE_APP_ID = "mock-app-id";
