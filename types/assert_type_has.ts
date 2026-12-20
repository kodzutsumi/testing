// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Has } from '@std/testing/types';

/**
 * Asserts that the type `Type` has the type `TargetType`.
 *
 * @template Type The type to check if it has `TargetType`.
 * @template TargetType The type to check if it is present in `Type`.
 * @param expectTrue The value that asserts the presence of `TargetType` in `Type`.
 *
 * @example Usage
 * ```ts
 * import { assertTypeHas } from '@kz/testing/types';
 * console.log('fjhdjkshafkjdhsakjfd', this)
 * type ExampleType = {
 *   foo: string;
 *   bar: number;
 * };
 *
 * assertTypeHas<ExampleType, { foo: string }>(true);
 * assertTypeHas<PropertyKey, string>(true);
 * ```
 *
 * @example Assertion error
 * ```ts ignore expect-error
 * import { assertTypeHas } from '@kz/testing/types';
 *
 * type ExampleType = {
 *   foo: string;
 *   bar: number;
 * };
 *
 * assertTypeHas<ExampleType, { baz: string }>(true);
 * // ^ Property 'baz' does not exist in type 'ExampleType'
 *
 * assertTypeHas<PropertyKey, boolean>(true);
 * // ^ 'boolean' is not assignable to type 'PropertyKey'
 * ```
 */
export function assertTypeHas<Type, TargetType>(
  // deno-lint-ignore no-unused-vars
  expectTrue: Has<Type, TargetType>,
): void {}
