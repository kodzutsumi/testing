// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestEventHandler } from './test_event_handler.ts';
import type { TestLabel } from './test_label.ts';
import type { TestMetadata } from './test_metadata.ts';

/**
 * Represents metadata for a test fixture.
 */
export type TestFixtureMetadata = {
  /**
   * The name of the test fixture.
   */
  name: TestLabel;

  /**
   * The label for the test fixture.
   */
  label?: TestLabel;

  /**
   * The tests contained within the test fixture.
   */
  tests: Record<TestLabel, TestMetadata>;

  /**
   * The event handlers associated with the test fixture.
   */
  events?: TestEventHandler[];
};
