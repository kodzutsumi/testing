// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { addTestEvent } from '../_internal/mod.ts';
import { type TestDecorator, TestEvent } from '../types/mod.ts';

/**
 * Registers an `AfterEach` event handler for the test fixture.
 *
 * @returns A test decorator that registers an `AfterEach` event handler.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { AfterEach, Test, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('AfterEachExample')
 * class _ {
 *   @Test()
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 *
 *   @Test()
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 *
 *   @AfterEach()
 *   afterEach(): void {
 *     console.log('After each test executed');
 *   }
 * }
 * ```
 */
export function AfterEach(): TestDecorator {
  return (target, context): void => {
    const name = context.name ?? target.name;

    addTestEvent({
      name,
      static: context.static,
      event: TestEvent.AfterEach,
    }, context);
  };
}
