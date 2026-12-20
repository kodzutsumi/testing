// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIsNever } from '@kz/testing/types';

const IS_TRUE = true;
const IS_FALSE = false;

@TestFixture('assertTypeIsNever')
class _ {
  @Should('check if a type is never')
  [TestNames.new](): void {
    assertTypeIsNever<never>(IS_TRUE);
  }

  @Should('fail if a type is not never')
  [TestNames.new](): void {
    assertTypeIsNever<PropertyKey>(IS_FALSE);
  }
}
