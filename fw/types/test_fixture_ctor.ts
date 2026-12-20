// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Represents the constructor of a test fixture.
 *
 * @template T The type of the test fixture constructor.
 */
export type TestFixtureCtor<
  T extends new (...args: unknown[]) => unknown = new (
    ...args: unknown[]
  ) => unknown,
> = T;
