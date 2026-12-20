// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Represents the options for generating test names.
 */
export type TestNameOptions = {
  /**
   * The prefix of the test name.
   */
  prefix?: string;

  /**
   * The offset for test name indexing.
   */
  offset?: number;

  /**
   * The delimiter used in the test name.
   */
  delimiter?: string;
};
