// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { addTestCase } from '../_internal/mod.ts';
import type { TestDecorator } from '../types/mod.ts';

/**
 * Registers a test case with the specified arguments for the test fixture.
 *
 * @param args The arguments for the test case.
 * @returns A test decorator that registers the test case.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assertEquals } from '@std/assert';
 * import { Test, TestCase, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('Test')
 * class _ {
 *   @Test()
 *   @TestCase(1, 2, 3)
 *   @TestCase(2, 3, 5)
 *   @TestCase(5, 6, 11)
 *   [TestNames.new](a: number, b: number, expected: number): void {
 *     assertEquals(a + b, expected);
 *   }
 * }
 * ```
 */
export function TestCase<Args extends unknown[] = unknown[]>(
  ...args: Args
): TestDecorator<Args> {
  return (target, context): void => {
    const name = context.name ?? target.name;

    addTestCase(name, args, context);
  };
}
