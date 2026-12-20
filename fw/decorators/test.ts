// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { registerTest, setTestLabel } from '../_internal/mod.ts';
import type { TestDecorator, TestLabel } from '../types/mod.ts';

/**
 * Registers a test with an optional label.
 *
 * @param label The label for the test.
 * @returns A test decorator that registers the test.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { Test, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('Test')
 * class _ {
 *   @Test()
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 * }
 * ```
 *
 * @example Named test
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { Test, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * const IS_TRUE = true;
 *
 * @TestFixture('Test')
 * class _ {
 *   @Test('My Test')
 *   [TestNames.new](): void {
 *     assert(IS_TRUE);
 *   }
 * }
 * ```
 */
export function Test<Args extends unknown[] = unknown[]>(
  label?: TestLabel,
): TestDecorator<Args> {
  return (target, context): void => {
    const name = context.name ?? target.name;

    registerTest(name, context);

    if (label) {
      setTestLabel(name, label, context);
    }
  };
}
