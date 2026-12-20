// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { setTestGroup } from '../_internal/mod.ts';
import type { TestDecorator, TestLabel } from '../types/mod.ts';

/**
 * Registers a test group for the test fixture.
 *
 * @param group The label for the test group.
 * @returns A test decorator that registers the test group.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { Test, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture()
 * class MyTests {
 *   @Test()
 *   @TestGroup('group1')
 *   [TestNames.new]() {
 *     assert(true);
 *   }
 * }
 * ```
 */
export function TestGroup<Args extends unknown[] = unknown[]>(
  group: TestLabel,
): TestDecorator<Args> {
  return (target, context): void => {
    const name = context.name ?? target.name;

    setTestGroup(name, group, context);
  };
}
