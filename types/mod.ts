// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Provides assertions for testing types.
 *
 * Most assertions utilize the same features of `@std/testing/types` and are provided to clean up import syntax.
 *
 * @example Usage
 * ```ts
 * import { assertTypeHas } from '@kz/testing/types';
 *
 * assertTypeHas<PropertyKey, string>(true);
 * ```
 *
 * is equivalent to
 *
 * ```ts
 * import { assertType, type Has } from '@std/testing/types';
 *
 * assertType<Has<PropertyKey, string>>(true);
 * ```
 *
 * @module
 */

export { assertTypeIsAny } from './assert_type_is_any.ts';
export { assertTypeIsNever } from './assert_type_is_never.ts';
export { assertTypeIsNil } from './assert_type_is_nil.ts';
export { assertTypeIsUnknown } from './assert_type_is_unknown.ts';
export { assertTypeHas } from './assert_type_has.ts';
export { assertTypeIs } from './assert_type_is.ts';
