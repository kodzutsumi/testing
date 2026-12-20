// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import { Should, TestFixture, TestNames } from '@kz/testing/fw';

import { _TestSuiteSymbol } from './_constants.ts';

@TestFixture('_TestSuiteSymbol')
class _ {
  @Should('be a symbol')
  [TestNames.new](): void {
    assertEquals(typeof _TestSuiteSymbol, 'symbol');
  }

  @Should('be @i11n/kz/testing#suite')
  [TestNames.new](): void {
    assertEquals(
      String(_TestSuiteSymbol),
      'Symbol(@i11n/kz/testing#suite)',
    );
  }
}
