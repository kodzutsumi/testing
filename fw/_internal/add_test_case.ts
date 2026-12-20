// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestLabel, TestMetadata } from '../types/mod.ts';
import { _getTestMetadata } from './_get_test_metadata.ts';

/**
 * Adds a test case to the test within the given context.
 *
 * @param name The original test label.
 * @param args The arguments for the test case.
 * @param context The decorator context containing the test metadata.
 * @returns The updated test metadata with the new test case.
 */
export function addTestCase<Args extends unknown[] = unknown[]>(
  name: TestLabel,
  args: Args,
  context: DecoratorContext,
): TestMetadata {
  const metadata = _getTestMetadata(name, context);

  metadata.cases ??= [];
  metadata.cases.push(args);

  return metadata;
}
