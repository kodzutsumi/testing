// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Represents a test method.
 *
 * @template Args The types of arguments the test method accepts.
 */
export type TestMethod<Args extends unknown[] = unknown[]> = (
  ...args: Args
) => void;
