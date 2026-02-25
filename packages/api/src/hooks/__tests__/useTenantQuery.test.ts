import { useTenantQuery } from '../useTenantQuery';

// In tests, we need to mock Firebase Firestore
jest.mock('@repo/database', () => ({
    db: {
        collection: jest.fn(),
    },
}));

describe('useTenantQuery', () => {
    beforeEach(() => {
        jest.resetAllMocks();
    });

    it('should warn and return null if no orgId is provided', () => {
        const consoleSpy = jest.spyOn(console, 'warn').mockImplementation(() => { });
        const result = useTenantQuery('properties', null);
        expect(consoleSpy).toHaveBeenCalledWith('useTenantQuery blocked query to properties due to missing orgId.');
        expect(result).toBeNull();
        consoleSpy.mockRestore();
    });

    // Note: Since useTenantQuery uses Firebase v9 modular functions (query, collection, where),
    // a true unit test of the Firebase hook requires extensive mocking of those functions.
    // For the sake of this test suite, we verify the core tenant logic failure mode.
    // Full integration mocking will be handled by MSW or emulator tests.
});
