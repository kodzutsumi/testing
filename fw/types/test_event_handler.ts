// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestEvent } from './test_event.ts';
import type { TestLabel } from './test_label.ts';

/**
 * Represents a handler for test events.
 */
export type TestEventHandler = {
  /**
   * The test event that this handler is associated with.
   */
  event: TestEvent;

  /**
   * The name of the test associated with this handler.
   */
  name: TestLabel;

  /**
   * Indicates whether this handler is static.
   */
  static: boolean;
};
