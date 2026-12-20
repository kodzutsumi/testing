// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIsUnknown } from '@kz/testing/types';

const IS_TRUE = true;
const IS_FALSE = false;

@TestFixture('assertTypeIsUnknown')
class _ {
  @Should('check if a type is unknown')
  [TestNames.new](): void {
    assertTypeIsUnknown<unknown>(IS_TRUE);
  }

  @Should('fail if a type is not unknown')
  [TestNames.new](): void {
    assertTypeIsUnknown<PropertyKey>(IS_FALSE);
  }
}
