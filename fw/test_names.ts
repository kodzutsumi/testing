// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createTestNameGenerator } from './create_test_name_generator.ts';
import type { TestNameGenerator } from './types/mod.ts';

/**
 * The default test name generator.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import {
 *   Test,
 *   TestFixture,
 *   TestNames,
 * } from '@kz/testing/fw';
 *
 * @TestFixture('Example')
 * class _ {
 *   @Test('test')
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 * }
 * ```
 */
export const TestNames: TestNameGenerator = createTestNameGenerator();
