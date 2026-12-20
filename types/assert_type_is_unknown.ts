// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { IsUnknown } from '@std/testing/types';

/**
 * Asserts that the type `Type` is `unknown`.
 *
 * @template Type The type to check if it is `unknown`.
 * @param expectTrue The value that asserts whether the type `Type` is `unknown`.
 *
 * @example Usage
 * ```ts
 * import { assertTypeIsUnknown } from '@kz/testing/types';
 *
 * assertTypeIsUnknown<unknown>(true);
 * ```
 *
 * @example Assertion error
 * ```ts ignore expect-error
 * import { assertTypeIsUnknown } from '@kz/testing/types';
 *
 * assertTypeIsUnknown<string>(true);
 * // ^ 'string' is not 'unknown'
 * ```
 */
export function assertTypeIsUnknown<Type>(
  // deno-lint-ignore no-unused-vars
  expectTrue: IsUnknown<Type>,
): void {}
