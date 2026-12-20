// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestDecorator } from './test_decorator.ts';
import type { TestFixtureDecorator } from './test_fixture_decorator.ts';
import type { TestFixtureMetadata } from './test_fixture_metadata.ts';
import type { TestMetadata } from './test_metadata.ts';

/**
 * Represents an inspector for test fixtures and test methods.
 */
export type TestInspector = {
  /**
   * Returns a decorator that can be applied to a test fixture class to inspect its metadata.
   *
   * @returns A tuple containing the test fixture decorator and an object with the fixture metadata.
   */
  fixture(): [TestFixtureDecorator, { metadata: TestFixtureMetadata }];
  /**
   * Returns a decorator that can be applied to a test method to inspect its metadata.
   *
   * @returns A tuple containing the test method decorator and an object with the test metadata.
   */
  test<Args extends unknown[] = unknown[]>(): [
    TestDecorator<Args>,
    { metadata: TestMetadata<Args> },
  ];
};
