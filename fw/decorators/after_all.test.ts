// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import { AfterAll, Test, TestFixture, TestNames } from '@kz/testing/fw';

let incrementer = 0;

@TestFixture('AfterAll')
class _ {
  @Test()
  [TestNames.new](): void {
    incrementer++;
  }

  @Test()
  [TestNames.new](): void {
    incrementer++;
  }

  @Test()
  [TestNames.new](): void {
    incrementer++;
  }

  @AfterAll()
  afterAll(): void {
    assertEquals(incrementer, 3);
    assertEquals(typeof AfterAll(), 'function');
  }
}
