// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestFixtureMetadata, TestLabel } from '../types/mod.ts';
import { _getTestFixtureMetadata } from './_get_test_fixture_metadata.ts';

/**
 * Sets the name for a test fixture within the given context.
 *
 * @param name The name to set for the test fixture.
 * @param context The decorator context containing the test fixture metadata.
 * @returns The updated test fixture metadata with the new name.
 */
export function setTestFixtureName(
  name: TestLabel,
  context: DecoratorContext,
): TestFixtureMetadata {
  const metadata = _getTestFixtureMetadata(context);

  metadata.name = name;

  return metadata;
}
