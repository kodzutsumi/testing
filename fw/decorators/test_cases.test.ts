// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Test,
  TestCases,
  TestFixture,
  TestNames,
  useInspect,
} from '@kz/testing/fw';

const [inspect, state] = useInspect.test<[number, number, number]>();
const [inspect2, state2] = useInspect.test<[number, number, number]>();

@TestFixture('TestCases')
class _ {
  @Test()
  @TestCases(
    [1, 2, 3],
    [3, 4, 7],
    [7, 8, 15],
  )
  @inspect
  [TestNames.new](a: number, b: number, expected: number): void {
    const { cases } = state.metadata;

    assertEquals(a + b, expected);
    assertEquals(cases?.length, 3);
  }

  @Test()
  @TestCases(
    [1, 2, 3],
    [3, 4, 7],
    [7, 8, 15],
  )
  @TestCases(
    [15, 16, 31],
    [31, 32, 63],
    [63, 64, 127],
  )
  @inspect2
  [TestNames.new](a: number, b: number, expected: number): void {
    const { cases } = state2.metadata;

    assertEquals(a + b, expected);
    assertEquals(cases?.length, 6);
  }
}
