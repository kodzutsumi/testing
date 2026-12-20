// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestDecorator, TestLabel, WithExtensions } from '../types/mod.ts';
import { Test } from './test.ts';

/**
 * Registers a test with a `with (...inputs)` label for the test fixture.
 *
 * `@With` allows you to specify the context or inputs for the test,
 * which will be reflected in the test label as `with (...inputs)`.
 *
 * > [!NOTE]
 * > When using the `@With` decorator inline, ensure you wrap the entire statement with
 * > parentheses. Depending on your formatter, you may need to ignore the formatting for this line
 * > to prevent it from removing the parentheses around the decorator.
 *
 * @param inputs The labels describing the context for the test.
 * @returns An object with methods to register `should` and `should not` tests.
 *
 * @example Usage
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { Test, TestFixture, TestNames, With } from '@kz/testing/fw';
 *
 * @TestFixture('Example')
 * class _ {
 *   // Note the use of parentheses around the `@With` decorator
 *   @(With('input1').Should('pass'))
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 * }
 * ```
 *
 * @example Ignoring Deno formatting
 * ```ts ignore nested-test
 * import { assert } from '@std/assert';
 * import { Test, TestFixture, TestNames, With } from '@kz/testing/fw';
 *
 * @TestFixture('Example')
 * class _ {
 *   // deno-fmt-ignore
 *   @(With('input1').Should('pass'))
 *   [TestNames.new](): void {
 *     assert(true);
 *   }
 * }
 * ```
 */
export function With(...inputs: TestLabel[]): WithExtensions {
  const prefix = `with (${inputs.join(', ')})`;

  return {
    Should(label: TestLabel): TestDecorator {
      return Test(`${prefix}, should ${label.toString()}`);
    },
    ShouldNot(label: TestLabel): TestDecorator {
      return Test(`${prefix}, should not ${label.toString()}`);
    },
    get reversed(): WithExtensions {
      return With(...inputs.reverse());
    },
  };
}
