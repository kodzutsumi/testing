// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIsNil } from '@kz/testing/types';

const IS_TRUE = true;
const IS_FALSE = false;

@TestFixture('assertTypeIsNil')
class _ {
  @Should('check if a type is nil (nullable)')
  [TestNames.new](): void {
    assertTypeIsNil<null | undefined>(IS_TRUE);
  }

  @Should('fail if a type is not nil')
  [TestNames.new](): void {
    assertTypeIsNil<PropertyKey>(IS_FALSE);
  }
}
