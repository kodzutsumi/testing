// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { addTestEvent } from '../_internal/mod.ts';
import { type TestDecorator, TestEvent } from '../types/mod.ts';

/**
 * Registers an `AfterAll` event handler for the test fixture.
 *
 * @returns A test decorator that registers an `AfterAll` event handler.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { AfterAll, Test, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('AfterAllExample')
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
 *   @AfterAll()
 *   afterAll(): void {
 *     console.log('After all tests executed');
 *   }
 * }
 * ```
 */
export function AfterAll(): TestDecorator {
  return (target, context): void => {
    const name = context.name ?? target.name;

    addTestEvent({
      name,
      static: context.static,
      event: TestEvent.AfterAll,
    }, context);
  };
}
