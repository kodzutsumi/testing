// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { addTestEvent } from '../_internal/mod.ts';
import { type TestDecorator, TestEvent } from '../types/mod.ts';

/**
 * Registers a `BeforeAll` event handler for the test fixture.
 *
 * @returns A test decorator that registers a `BeforeAll` event handler.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { BeforeAll, Test, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('BeforeAllExample')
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
 *   @BeforeAll()
 *   beforeAll(): void {
 *     console.log('Before all tests executed');
 *   }
 * }
 * ```
 */
export function BeforeAll(): TestDecorator {
  return (target, context): void => {
    const name = context.name ?? target.name;

    addTestEvent({
      name,
      static: context.static,
      event: TestEvent.BeforeAll,
    }, context);
  };
}
