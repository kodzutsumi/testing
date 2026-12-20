// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestEventHandler, TestFixtureMetadata } from '../types/mod.ts';
import { _getTestFixtureMetadata } from './_get_test_fixture_metadata.ts';

/**
 * Adds a test event handler to the test fixture within the given context.
 *
 * @param event The test event handler to add.
 * @param context The decorator context containing the test fixture metadata.
 * @returns The updated test fixture metadata with the new event handler.
 */
export function addTestEvent(
  event: TestEventHandler,
  context: DecoratorContext,
): TestFixtureMetadata {
  const metadata = _getTestFixtureMetadata(context);

  metadata.events ??= [];
  metadata.events.push(event);

  return metadata;
}
