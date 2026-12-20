// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import { AfterEach, Test, TestFixture, TestNames } from '@kz/testing/fw';

let incrementer = 0;
let test = 0;

@TestFixture('AfterEach')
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

  @AfterEach()
  afterEach(): void {
    assertEquals(incrementer, test);
  }
}
