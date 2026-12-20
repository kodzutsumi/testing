// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Test,
  TestCase,
  TestCaseFormat,
  TestFixture,
  TestNames,
  useInspect,
} from '@kz/testing/fw';

const [inspect, state] = useInspect.test<[number, number, number]>();

@TestFixture('TestCaseFormat')
class _ {
  @Test()
  @TestCase(1, 2, 3)
  @TestCase(2, 3, 5)
  @TestCase(5, 6, 11)
  @TestCaseFormat('%d + %d = %d')
  @inspect
  [TestNames.new](a: number, b: number, expected: number): void {
    const { cases } = state.metadata;

    assertEquals(a + b, expected);
    assertEquals(cases?.length, 3);
  }
}
