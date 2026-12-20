// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { IsExact } from '@std/testing/types';

/**
 * Asserts that the type `Type` is exactly equal to `TargetType`.
 *
 * @template Type The type to check if is exactly equal to `TargetType`.
 * @template TargetType The type to check if is exactly equal to `Type`.
 * @param expectTrue The value that asserts the exact equality of `Type` and `TargetType`.
 *
 * @example Usage
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 *
 * assertTypeIs<string, string>(true);
 * assertTypeIs<number, number>(true);
 * ```
 *
 * @example Assertion error
 * ```ts ignore expect-error
 * import { assertTypeIs } from '@kz/testing/types';
 *
 * assertTypeIs<string, number>(true);
 * // ^ 'string' is not exactly equal to 'number'
 * ```
 */
export function assertTypeIs<Type, TargetType>(
  // deno-lint-ignore no-unused-vars
  expectTrue: IsExact<Type, TargetType>,
): void {}
