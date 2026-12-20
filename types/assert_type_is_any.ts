// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { IsAny } from '@std/testing/types';

/**
 * Asserts that the type `Type` is `any`.
 *
 * @template Type The type to check if it is `any`.
 * @param expectTrue The value that asserts whether the type `Type` is `any`.
 *
 * @example Usage
 * ```ts
 * import { assertTypeIsAny } from '@kz/testing/types';
 *
 * assertTypeIsAny<any>(true);
 * ```
 *
 * @example Assertion error
 * ```ts ignore expect-error
 * import { assertTypeIsAny } from '@kz/testing/types';
 *
 * assertTypeIsAny<string>(true);
 * // ^ 'string' is not 'any'
 * ```
 */
export function assertTypeIsAny<Type>(
  // deno-lint-ignore no-unused-vars
  expectTrue: IsAny<Type>,
): void {}
