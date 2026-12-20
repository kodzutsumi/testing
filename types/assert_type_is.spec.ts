// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;
const IS_FALSE = false;

@TestFixture('assertTypeIs')
class _ {
  @Should('check if a type is exactly a type')
  [TestNames.new](): void {
    assertTypeIs<PropertyKey, PropertyKey>(IS_TRUE);
  }

  @Should('fail if a type is not exactly a type')
  [TestNames.new](): void {
    assertTypeIs<PropertyKey, string>(IS_FALSE);
  }
}
