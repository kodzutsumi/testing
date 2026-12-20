// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { IsNullable } from '@std/testing/types';

/**
 * Asserts that the type `Type` is `null` or `undefined`.
 *
 * @template Type The type to check if it is `null` or `undefined`.
 * @param expectTrue The value that asserts whether the type `Type` is `null` or `undefined`.
 *
 * @example Usage
 * ```ts
 * import { assertTypeIsNil } from '@kz/testing/types';
 *
 * assertTypeIsNil<null>(true);
 * assertTypeIsNil<undefined>(true);
 * ```
 *
 * @example Assertion error
 * ```ts ignore expect-error
 * import { assertTypeIsNil } from '@kz/testing/types';
 *
 * assertTypeIsNil<string>(true);
 * // ^ 'string' is not 'null' or 'undefined'
 * ```
 */
export function assertTypeIsNil<Type>(
  // deno-lint-ignore no-unused-vars
  expectTrue: IsNullable<Type>,
): void {}
