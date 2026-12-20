// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  TestFixture,
  type TestFixtureMetadata,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestFixtureMetadata')
class _ {
  @Test('custom fixture metadata')
  [TestNames.new](): void {
    const testFixtureMetadata: TestFixtureMetadata = {
      name: 'test',
      tests: {},
      events: [],
      label: Symbol('test'),
    };

    assertTypeIs<
      typeof testFixtureMetadata,
      TestFixtureMetadata
    >(IS_TRUE);
  }
}
