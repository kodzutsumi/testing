// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestFixtureMetadata } from '../types/mod.ts';
import { _TestSuiteSymbol } from './_constants.ts';

/**
 * Retrieves the test fixture metadata for the given context.
 *
 * @param context The decorator context containing the test fixture metadata.
 * @returns The test fixture metadata associated with the given context.
 */
export function _getTestFixtureMetadata(
  context: DecoratorContext,
): TestFixtureMetadata {
  if (!['class', 'method'].includes(context.kind)) {
    throw new Error('Decorator can only be used on classes or methods.');
  }

  const metadata = context.metadata;

  metadata[_TestSuiteSymbol] ??= {};

  return metadata[_TestSuiteSymbol] as TestFixtureMetadata;
}
