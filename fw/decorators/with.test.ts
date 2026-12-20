// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals, assertNotEquals } from '@std/assert';
import { TestFixture, TestNames, With } from '@kz/testing/fw';

@TestFixture('With')
class _ {
  // deno-fmt-ignore
  @(With('2', '3').Should('equal 5'))
  [TestNames.new](): void {
    assertEquals(2 + 3, 5);
  }

  // deno-fmt-ignore
  @(With('2', '3').ShouldNot('equal 6'))
  [TestNames.new](): void {
    assertNotEquals(2 + 3, 6);
  }

  // deno-fmt-ignore
  @(With('2', '3').reversed.Should('equal 1'))
  [TestNames.new](): void {
    assertEquals(3 - 2, 1);
  }
}
