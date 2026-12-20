// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestLabel, TestMetadata } from '../types/mod.ts';
import { _getTestMetadata } from './_get_test_metadata.ts';

/**
 * Sets the display name for a test within the given context.
 *
 * @param name The original test label.
 * @param display The display name to set for the test.
 * @param context The decorator context containing the test metadata.
 * @returns The updated test metadata with the new display name.
 */
export function setTestName(
  name: TestLabel,
  display: TestLabel,
  context: DecoratorContext,
): TestMetadata {
  const metadata = _getTestMetadata(name, context);

  metadata.name = display;

  return metadata;
}
