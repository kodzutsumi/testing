// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  TestFixture,
  type TestNameGenerator,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestNameGenerator')
class _ {
  @Test('custom test name generator')
  [TestNames.new](): void {
    const testNameGenerator: TestNameGenerator = {
      new: 'test',
    };

    assertTypeIs<
      typeof testNameGenerator,
      TestNameGenerator
    >(IS_TRUE);
  }
}
