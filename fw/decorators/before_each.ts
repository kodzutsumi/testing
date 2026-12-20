// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { addTestEvent } from '../_internal/mod.ts';
import { type TestDecorator, TestEvent } from '../types/mod.ts';

/**
 * Registers a `BeforeEach` event handler for the test fixture.
 *
 * @returns A test decorator that registers an `BeforeEach` event handler.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { BeforeEach, Test, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * @TestFixture('BeforeEachExample')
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
 *   @BeforeEach()
 *   beforeEach(): void {
 *     console.log('Before each test executed');
 *   }
 * }
 * ```
 */
export function BeforeEach(): TestDecorator {
  return (target, context): void => {
    const name = context.name ?? target.name;

    addTestEvent({
      name,
      static: context.static,
      event: TestEvent.BeforeEach,
    }, context);
  };
}
