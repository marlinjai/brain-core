import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Unit tests, and the check that the committed SDK reference matches the source.
    include: ['src/**/*.spec.ts', 'scripts/__tests__/**/*.test.ts'],
    testTimeout: 60_000,
  },
});
