// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestLabel, TestMetadata } from '../types/mod.ts';
import { _getTestMetadata } from './_get_test_metadata.ts';

/**
 * Registers a test within the given context.
 *
 * @param name The original test label.
 * @param context The decorator context containing the test metadata.
 * @returns The registered test metadata.
 */
export function registerTest(
  name: TestLabel,
  context: DecoratorContext,
): TestMetadata {
  const metadata = _getTestMetadata(name, context);

  metadata.name ??= name;

  return metadata;
}
