/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    projects: [
        '<rootDir>/packages/api/jest.config.js',
        '<rootDir>/packages/ui/jest.config.js',
        '<rootDir>/apps/web/jest.config.js',
    ],
};
