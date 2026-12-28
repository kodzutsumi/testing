// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestDecorator, TestLabel } from '../types/mod.ts';
import { Test } from './test.ts';

/**
 * Registers a test with a `covered by` label for the test fixture.
 *
 * @param label The label describing the tests that cover this behavior.
 * @returns A test decorator that registers the `covered by` test.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert, assertEquals } from '@std/assert';
 * import { CoveredBy, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('Test')
 * class _ {
 *   @CoveredBy('Example', 'OtherTest')
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 * }
 * ```
 */
export function CoveredBy<Args extends unknown[] = unknown[]>(
  ...labels: TestLabel[]
): TestDecorator<Args> {
  const label = labels.map((l) => l.toString()).join(', ');

  return Test(`should be covered by: ${label.toString()}`);
}
