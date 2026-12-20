// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestDecorator } from './test_decorator.ts';

/**
 * Represents test naming extensions provided by the `@With` decorator.
 */
export type WithExtensions = {
  /**
   * Provides a test with a `should` label.
   *
   * @param label The label for the test.
   */
  Should(label: string): TestDecorator;

  /**
   * Provides a test with a `should not` label.
   *
   * @param label The label for the test.
   */
  ShouldNot(label: string): TestDecorator;

  /**
   * Provides a reversed version of the `WithExtensions`.
   */
  reversed: WithExtensions;
};
