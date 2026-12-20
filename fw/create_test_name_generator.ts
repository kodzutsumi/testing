// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { testNameGenerator } from './_internal/mod.ts';
import type { TestNameGenerator, TestNameOptions } from './types/mod.ts';

/**
 * Creates a test name generator with the specified options.
 *
 * @param options The options for the test name generator.
 * @returns A test name generator instance.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { createTestNameGenerator, Test, TestFixture } from '@kz/testing/fw';
 *
 * const testNames = createTestNameGenerator({
 *   prefix: 't',
 *   delimiter: '@',
 *   offset: 10,
 * });
 *
 * @TestFixture('Example')
 * class _ {
 *   @Test('test')
 *   [testNames.new](): void {
 *     assert(true);
 *   }
 * }
 * ```
 */
export function createTestNameGenerator(
  options?: TestNameOptions,
): TestNameGenerator {
  const generator = testNameGenerator(options);

  return {
    get new() {
      return generator.next().value;
    },
  };
}
