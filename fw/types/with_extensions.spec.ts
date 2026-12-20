// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  type TestDecorator,
  TestFixture,
  TestNames,
  type WithExtensions,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('WithExtensions')
class _ {
  @Test('custom with extensions')
  [TestNames.new](): void {
    const withExtensions: WithExtensions = {
      Should(_label: string): TestDecorator {
        return () => {};
      },
      ShouldNot(_label: string): TestDecorator {
        return () => {};
      },
      get reversed(): WithExtensions {
        return withExtensions;
      },
    };

    assertTypeIs<
      typeof withExtensions,
      WithExtensions
    >(IS_TRUE);
  }
}
