// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestNameOptions } from '../types/mod.ts';

/**
 * Generates test names based on the provided options.
 *
 * @param options The options for generating test names.
 * @returns A generator that yields test names based on the provided options.
 */
export function* testNameGenerator(
  options: TestNameOptions = {},
): Generator<string, string, number> {
  const {
    prefix = 'test',
    offset = 0,
    delimiter = '#',
  } = options;

  let index = offset;

  while (true) {
    const testName = `${prefix}${delimiter}${index}`;
    const value = yield testName;

    if (value !== undefined) {
      index += value;
    } else {
      index++;
    }
  }
}
