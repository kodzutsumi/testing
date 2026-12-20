// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { addTestCase } from '../_internal/mod.ts';
import type { TestDecorator } from '../types/mod.ts';

/**
 * Registers multiple test cases with the specified arguments for the test fixture.
 *
 * @param args The arguments for the test cases.
 * @returns A test decorator that registers the test cases.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assertEquals } from '@std/assert';
 * import { Test, TestCases, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('Test')
 * class _ {
 *   @Test()
 *   @TestCases(
 *     [1, 2, 3],
 *     [3, 4, 7],
 *     [7, 8, 15],
 *   )
 *   [TestNames.new](a: number, b: number, expected: number): void {
 *     assertEquals(a + b, expected);
 *   }
 *
 *   @Test()
 *   @TestCases(
 *     [1, 2, 3],
 *     [3, 4, 7],
 *     [7, 8, 15],
 *   )
 *   @TestCases(
 *     [15, 16, 31],
 *     [31, 32, 63],
 *     [63, 64, 127],
 *   )
 *   [TestNames.new](a: number, b: number, expected: number): void {
 *     assertEquals(a + b, expected);
 *   }
 * }
 * ```
 */
export function TestCases<Args extends unknown[] = unknown[]>(
  ...args: Args[]
): TestDecorator<Args> {
  return (target, context): void => {
    const name = context.name ?? target.name;

    args.forEach((arg) => addTestCase(name, arg, context));
  };
}
