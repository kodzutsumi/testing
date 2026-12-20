// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import { BeforeEach, Test, TestFixture, TestNames } from '@kz/testing/fw';

let incrementer = 0;
let test = 0;

@TestFixture('BeforeEach')
class _ {
  @Test()
  [TestNames.new](): void {
    incrementer++;
    test = 1;
  }

  @Test()
  [TestNames.new](): void {
    incrementer++;
    test = 2;
  }

  @Test()
  [TestNames.new](): void {
    incrementer++;
    test = 3;
  }

  @BeforeEach()
  beforeEach(): void {
    assertEquals(incrementer, test);
  }
}
