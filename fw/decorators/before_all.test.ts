// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import { BeforeAll, Test, TestFixture, TestNames } from '@kz/testing/fw';

let incrementer = 0;

@TestFixture('BeforeAll')
class _ {
  @Test()
  [TestNames.new](): void {
    incrementer = 1;
  }

  @Test()
  [TestNames.new](): void {
    incrementer = 2;
  }

  @Test()
  [TestNames.new](): void {
    incrementer = 3;
  }

  @BeforeAll()
  beforeAll(): void {
    assertEquals(incrementer, 0);
  }
}
