// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

const IS_TRUE = true;
const IS_FALSE = false;

@TestFixture('assertTypeHas')
class _ {
  @Should('check if a type has a specific type')
  [TestNames.new](): void {
    assertTypeHas<PropertyKey, string>(IS_TRUE);
  }

  @Should('fail if a type does not have a specific type')
  [TestNames.new](): void {
    assertTypeHas<PropertyKey, boolean>(IS_FALSE);
  }
}
