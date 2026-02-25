import '@testing-library/jest-dom';

// Polyfill Node.js Request/Response objects for JSDOM
if (typeof Request === 'undefined') {
    global.Request = require('node-fetch').Request as any;
    global.Response = require('node-fetch').Response as any;
    global.Headers = require('node-fetch').Headers as any;
}
