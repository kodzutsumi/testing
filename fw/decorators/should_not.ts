// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestDecorator, TestLabel } from '../types/mod.ts';
import { Test } from './test.ts';

/**
 * Registers a test with a `should not` label for the test fixture.
 *
 * @param label The label describing the behavior that should not occur.
 * @returns A test decorator that registers the `should not` test.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assertEquals, assertFalse } from '@std/assert';
 * import { ShouldNot, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('Test')
 * class _ {
 *   @ShouldNot('be true')
 *   [TestNames.new](): void {
 *     assertFalse(false);
 *   }
 * }
 * ```
 */
export function ShouldNot<Args extends unknown[] = unknown[]>(
  label: TestLabel,
): TestDecorator<Args> {
  return Test(`should not ${label.toString()}`);
}
