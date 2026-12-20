// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestLabel } from '../types/mod.ts';

/**
 * Converts a test label into a human-readable string.
 *
 * @param name The test label to be converted into a human-readable string.
 * @returns A human-readable string representation of the test label.
 */
export function _createLabel(name: TestLabel): string {
  const stringified = name.toString();
  const cleaned = stringified
    .replace(/(_|-)/g, ' ')
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();

  return cleaned;
}
