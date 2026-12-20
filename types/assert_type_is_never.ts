// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { IsNever } from '@std/testing/types';

/**
 * Asserts that the type `Type` is `never`.
 *
 * @template Type The type to check if it is `never`.
 * @param expectTrue The value that asserts whether the type `Type` is `never`.
 *
 * @example Usage
 * ```ts
 * import { assertTypeIsNever } from '@kz/testing/types';
 *
 * assertTypeIsNever<never>(true);
 * ```
 *
 * @example Assertion error
 * ```ts ignore expect-error
 * import { assertTypeIsNever } from '@kz/testing/types';
 *
 * assertTypeIsNever<string>(true);
 * // ^ 'string' is not 'never'
 * ```
 */
export function assertTypeIsNever<Type>(
  // deno-lint-ignore no-unused-vars
  expectTrue: IsNever<Type>,
): void {}
