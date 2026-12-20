// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIsAny } from '@kz/testing/types';

const IS_TRUE = true;
const IS_FALSE = false;

@TestFixture('assertTypeIsAny')
class _ {
  @Should('check if a type is any')
  [TestNames.new](): void {
    // deno-lint-ignore no-explicit-any
    assertTypeIsAny<any>(IS_TRUE);
  }

  @Should('fail if a type is not any')
  fail(): void {
    assertTypeIsAny<PropertyKey>(IS_FALSE);
  }
}
