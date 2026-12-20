// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestLabel, TestMetadata } from '../types/mod.ts';
import { _getTestFixtureMetadata } from './_get_test_fixture_metadata.ts';

/**
 * Retrieves the test metadata for a given test within the specified context.
 *
 * @param name The original test label.
 * @param context The decorator context containing the test metadata.
 * @returns The test metadata associated with the given test label.
 */
export function _getTestMetadata(
  name: TestLabel,
  context: DecoratorContext,
): TestMetadata {
  const metadata = _getTestFixtureMetadata(context);

  if (context.kind === 'class') {
    return metadata.tests[name];
  }
  // deno-coverage-ignore-start - Untestable
  if (context.kind !== 'method') {
    throw new Error('Decorator can only be used on methods.');
  }
  // deno-coverage-ignore-stop

  metadata.tests ??= {};
  metadata.tests[name] ??= {
    name,
    static: context.static,
  };

  return metadata.tests[name];
}
