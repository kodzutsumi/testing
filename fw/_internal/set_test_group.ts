// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestLabel, TestMetadata } from '../types/mod.ts';
import { _getTestMetadata } from './_get_test_metadata.ts';

/**
 * Sets the group for a test within the given context.
 *
 * @param name The original test label.
 * @param group The group to set for the test.
 * @param context The decorator context containing the test metadata.
 * @returns The updated test metadata with the new group.
 */
export function setTestGroup(
  name: TestLabel,
  group: TestLabel,
  context: DecoratorContext,
): TestMetadata {
  const metadata = _getTestMetadata(name, context);

  metadata.group = group;

  return metadata;
}
