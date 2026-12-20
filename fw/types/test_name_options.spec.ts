// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  TestFixture,
  type TestNameOptions,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestNameOptions')
class _ {
  @Test('custom test name options')
  [TestNames.new](): void {
    const testNameOptions: TestNameOptions = {
      prefix: 'test',
      offset: 0,
      delimiter: '_',
    };

    assertTypeIs<
      typeof testNameOptions,
      TestNameOptions
    >(IS_TRUE);
  }
}
