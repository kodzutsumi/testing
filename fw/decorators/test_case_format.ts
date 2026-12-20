// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { setTestCaseFormat } from '../_internal/mod.ts';
import type { TestDecorator } from '../types/mod.ts';

/**
 * Defines the format for test case names.
 *
 * @param format The format string for the test case names.
 * @returns A test decorator that sets the test case format.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assertEquals } from '@std/assert';
 * import {
 *   Test,
 *   TestCase,
 *   TestCaseFormat,
 *   TestFixture,
 *   TestNames,
 * } from '@kz/testing/fw';
 *
 * @TestFixture('Test')
 * class _ {
 *   @Test()
 *   @TestCase(1, 2, 3)
 *   @TestCase(2, 3, 5)
 *   @TestCase(5, 6, 11)
 *   @TestCaseFormat('%d + %d = %d')
 *   [TestNames.new](a: number, b: number, expected: number): void {
 *     assertEquals(a + b, expected);
 *   }
 * }
 * ```
 */
export function TestCaseFormat<Args extends unknown[] = unknown[]>(
  format: string,
): TestDecorator<Args> {
  return (target, context): void => {
    const name = context.name ?? target.name;

    setTestCaseFormat(name, format, context);
  };
}
