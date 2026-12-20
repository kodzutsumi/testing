// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestFixtureMetadata, TestLabel } from '../types/mod.ts';
import { _getTestFixtureMetadata } from './_get_test_fixture_metadata.ts';

/**
 * Sets the label for a test fixture within the given context.
 *
 * @param label The label to set for the test fixture.
 * @param context The decorator context containing the test fixture metadata.
 * @returns The updated test fixture metadata with the new label.
 */
export function setTestFixtureLabel(
  label: TestLabel,
  context: DecoratorContext,
): TestFixtureMetadata {
  const metadata = _getTestFixtureMetadata(context);

  metadata.label = label;

  return metadata;
}
