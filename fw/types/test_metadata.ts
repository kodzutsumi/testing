// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestLabel } from './test_label.ts';

/**
 * Represents metadata for a test.
 *
 * @template Args The types of arguments the test method accepts.
 */
export type TestMetadata<Args extends unknown[] = unknown[]> = {
  /**
   * The name of the test.
   */
  name: TestLabel;

  /**
   * The label for the test.
   */
  label?: TestLabel;

  /**
   * The group to which the test belongs.
   */
  group?: TestLabel;

  /**
   * Indicates whether the test is static.
   */
  static: boolean;

  /**
   * The test cases for the test method.
   */
  cases?: Args[];

  /**
   * The label format for the test case.
   */
  caseFormat?: string;
};
