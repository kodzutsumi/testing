// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestFixtureMetadata, TestLabel } from '../types/mod.ts';
import { _getTestFixtureMetadata } from './_get_test_fixture_metadata.ts';

/**
 * Registers a test fixture within the given context.
 *
 * @param name The name of the test fixture.
 * @param context The decorator context containing the test fixture metadata.
 * @returns The registered test fixture metadata.
 */
export function registerTestFixture(
  name: TestLabel,
  context: DecoratorContext,
): TestFixtureMetadata {
  const metadata = _getTestFixtureMetadata(context);

  metadata.name ??= name;

  return metadata;
}
