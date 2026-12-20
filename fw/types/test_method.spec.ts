// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Test, TestFixture, type TestMethod, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestMethod')
class _ {
  @Test('custom test method')
  [TestNames.new](): void {
    const testMethod: TestMethod = (..._args: unknown[]) => {};

    assertTypeIs<
      typeof testMethod,
      TestMethod
    >(IS_TRUE);
  }
}
