// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  TestFixture,
  type TestMetadata,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestMetadata')
class _ {
  @Test('custom test metadata')
  [TestNames.new](): void {
    const testMetadata: TestMetadata = {
      name: Symbol('test'),
      static: false,
      cases: [],
    };

    assertTypeIs<
      typeof testMetadata,
      TestMetadata
    >(IS_TRUE);
  }
}
