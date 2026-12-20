// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  TestFixture,
  type TestFixtureCtor,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestFixtureCtor')
class _ {
  @Test('match fixture constructor')
  [TestNames.new](): void {
    class _ {}

    assertTypeHas<
      typeof _,
      TestFixtureCtor
    >(IS_TRUE);
  }
}
