// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestDecorator, TestLabel } from './types/mod.ts';
import { TestGroup } from './decorators/mod.ts';

/**
 * Creates test groups based on the provided descriptions.
 *
 * Test within a group are ran within the context of that group,
 * ensuring isolation and proper grouping of related tests.
 *
 * @template Type The type representing the keys for the test groups.
 * @template Args The type of arguments for the test decorators.
 * @param descriptions An object mapping keys to test group labels.
 * @returns An object mapping keys to test decorators for the corresponding test groups.
 *
 * @example Usage
 * ```ts expect-error ignore
 * import { assert } from '@std/assert';
 * import { createGroups, Test, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * const groups = createGroups({
 *   group1: 'Group 1',
 *   group2: 'Group 2',
 * });
 *
 * @TestFixture('Example')
 * class _ {
 *   @groups.group1
 *   @Test('should pass')
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 * }
 * ```
 *
 * @example Types
 * ```ts expect-error ignore
 * import {
 *   assertTypeIs,
 *   assertTypeIsAny,
 *   assertTypeIsUnknown,
 * } from '@kz/testing/types';
 * import { createGroups, Test, TestFixture, TestNames } from '@kz/testing/fw';
 *
 * type Types = {
 *   unknown: unknown;
 *   string: string;
 * };
 *
 * const groups = createGroups<Types>({
 *   unknown: 'unknown',
 *   string: 'string',
 * });
 *
 * @TestFixture('Example')
 * class _ {
 *   @groups.unknown
 *   @Test('should be false')
 *   [TestNames.new](): void {
 *     assertTypeIsAny<Types['unknown']>(false);
 *   }
 *
 *   @groups.unknown
 *   @Test('should be true')
 *   [TestNames.new](): void {
 *     assertTypeIsUnknown<Types['unknown']>(true);
 *   }
 *
 *   @groups.unknown
 *   @Test('should be false')
 *   [TestNames.new](): void {
 *     assertTypeIs<Types['unknown'], string>(false);
 *   }
 *
 *   @groups.string
 *   @Test('should be false')
 *   [TestNames.new](): void {
 *     assertTypeIsAny<Types['string']>(false);
 *   }
 *
 *   @groups.string
 *   @Test('should be false')
 *   [TestNames.new](): void {
 *     assertTypeIsUnknown<Types['string']>(false);
 *   }
 *
 *   @groups.string
 *   @Test('should be true')
 *   [TestNames.new](): void {
 *     assertTypeIs<Types['string'], string>(true);
 *   }
 * }
 * ```
 */
export function createGroups<
  Type extends Record<string, unknown>,
  Args extends unknown[] = unknown[],
>(
  descriptions: {
    [Key in keyof Type]: TestLabel;
  },
): Record<keyof Type, TestDecorator<Args>> {
  const groups = Object
    .fromEntries(
      Object.entries(descriptions)
        .map(([key, value]) => {
          return [key, TestGroup(value)];
        }),
    ) as Record<keyof Type, TestDecorator<Args>>;

  return groups;
}
