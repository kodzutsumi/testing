// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Testing framework utilities and decorators.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert, assertEquals } from '@std/assert';
 * import {
 *   Test,
 *   TestFixture,
 *   TestNames,
 *   TestCases,
 * } from '@kz/testing/fw';
 *
 * @TestFixture('Example')
 * class Example {
 *   @Test('should pass')
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 *
 *   @Test('should square')
 *   @TestCases(
 *     [2, 4],
 *     [5, 10],
 *     [10, 100],
 *   )
 *   [TestNames.new](value: number, expected: number): void {
 *     assertEquals(value * value, expected);
 *   }
 * }
 * ```
 *
 * @module
 */

export * from './decorators/mod.ts';
export * from './types/mod.ts';

export { createTestNameGenerator } from './create_test_name_generator.ts';
export { createGroups } from './create_groups.ts';
export { createInputs } from './create_inputs.ts';
export { TestNames } from './test_names.ts';
