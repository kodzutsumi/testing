// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import { Should, TestFixture, TestNames } from '@kz/testing/fw';

@TestFixture('testNameGenerator')
class _ {
  @Should('generate sequential test names')
  [TestNames.new](): void {
    assertEquals(TestNames.new, 'test#1');
    assertEquals(TestNames.new, 'test#2');
    assertEquals(TestNames.new, 'test#3');
  }
}
