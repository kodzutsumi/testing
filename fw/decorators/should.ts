// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestDecorator, TestLabel } from '../types/mod.ts';
import { Test } from './test.ts';

/**
 * Registers a test with a `should` label for the test fixture.
 *
 * @param label The label describing the behavior that should occur.
 * @returns A test decorator that registers the `should` test.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert, assertEquals } from '@std/assert';
 * import { Should, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('Test')
 * class _ {
 *   @Should('be true')
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 * }
 * ```
 */
export function Should<Args extends unknown[] = unknown[]>(
  label: TestLabel,
): TestDecorator<Args> {
  return Test(`should ${label.toString()}`);
}
