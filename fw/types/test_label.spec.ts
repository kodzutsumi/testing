// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, type TestLabel, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestLabel')
class _ {
  @Should('match symbol')
  [TestNames.new](): void {
    const testLabel: TestLabel = Symbol('test');
    assertTypeHas<
      typeof testLabel,
      TestLabel
    >(IS_TRUE);
  }

  @Should('match string')
  [TestNames.new](): void {
    const testLabel: TestLabel = 'test';
    assertTypeHas<
      typeof testLabel,
      TestLabel
    >(IS_TRUE);
  }
}
