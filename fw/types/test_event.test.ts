// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Test, TestEvent, TestFixture, TestNames } from '@kz/testing/fw';
import { assertEquals } from '@std/assert';

@TestFixture('TestEvent')
class _ {
  @Test('match event values')
  [TestNames.new](): void {
    assertEquals(TestEvent.AfterAll, 1);
    assertEquals(TestEvent.BeforeAll, 0);
    assertEquals(TestEvent.AfterEach, 3);
    assertEquals(TestEvent.BeforeEach, 2);
  }
}
