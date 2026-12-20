// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  registerTestFixture,
  setTestFixtureLabel,
  TestRunner,
} from '../_internal/mod.ts';
import type { TestFixtureDecorator, TestLabel } from '../types/mod.ts';

/**
 * Registers a test fixture with an optional label.
 *
 * @param label The label for the test fixture.
 * @returns A test fixture decorator that registers the test fixture.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { Test, TestFixture, TestNames, useInspect } from '@kz/testing/fw';
 *
 * @TestFixture()
 * class _Example {
 *   @Test()
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 * }
 * ```
 */
export function TestFixture(label?: TestLabel): TestFixtureDecorator {
  return (target, context): void => {
    const name = context.name ?? target.name;

    registerTestFixture(name, context);

    if (label) {
      setTestFixtureLabel(label, context);
    }

    const runner = new TestRunner(target, context);
    void runner.executeTestFixture();
  };
}
