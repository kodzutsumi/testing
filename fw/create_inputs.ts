// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestLabel, WithExtensions } from './types/mod.ts';
import { With } from './decorators/with.ts';

/**
 * Creates test inputs based on the provided descriptions.
 *
 * Test inputs allow you to define reusable sets of input values for your tests,
 * making it easier to manage and apply consistent test data across multiple tests.
 *
 * @template Type The type representing the keys for the test inputs.
 * @param descriptions An object mapping keys to test input labels or arrays of labels.
 * @returns An object mapping keys to `WithExtensions` for the corresponding test inputs.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assertEquals } from '@std/assert';
 * import {
 *   createInputs,
 *   TestFixture,
 *   TestNames,
 * } from '@kz/testing/fw';
 *
 * const inputs = createInputs({
 *   input1: ['john', 'smith'],
 *   input2: ['jane', 'doe'],
 * });
 *
 * function createEmail(
 *   firstName: string,
 *   lastName: string,
 * ): string {
 *   const initial = firstName.charAt(0);
 *   const email = `${initial}${lastName}@example.com`.toLowerCase();
 *
 *   return email;
 * }
 *
 * @TestFixture('Example')
 * class _ {
 *   @inputs.input1.Should('be jsmith@example.com')
 *   [TestNames.new](): void {
 *     const email = createEmail('john', 'smith');
 *
 *     assertEquals(email, 'jsmith@example.com');
 *   }
 *
 *   @inputs.input2.Should('be jdoe@example.com')
 *   [TestNames.new](): void {
 *     const email = createEmail('jane', 'doe');
 *
 *     assertEquals(email, 'jdoe@example.com');
 *   }
 * }
 * ```
 */
export function createInputs<Type extends Record<string, unknown>>(
  descriptions: {
    [Key in keyof Type]: TestLabel | TestLabel[];
  },
): Record<keyof Type, WithExtensions> {
  const inputs = Object
    .fromEntries(
      Object.entries(descriptions)
        .map(([key, value]) => {
          const values = Array.isArray(value) ? value : [value];

          return [key, With(...values)];
        }),
    ) as Record<keyof Type, WithExtensions>;

  return inputs;
}
