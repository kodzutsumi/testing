// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Should,
  TestCases,
  TestFixture,
  type TestNameOptions,
  TestNames,
} from '@kz/testing/fw';

import { testNameGenerator } from './mod.ts';

const prefix = 'example';
const offset = 10;
const delimiter = '@';

const inputs: Record<string, TestNameOptions | undefined> = {
  default: undefined,
  empty: {},
  prefix: { prefix },
  offset: { offset },
  delimiter: { delimiter },
  prefixOffset: { prefix, offset },
  prefixDelimiter: { prefix, delimiter },
  offsetDelimiter: { offset, delimiter },
  all: { prefix, offset, delimiter },
};

const expectations: Record<keyof typeof inputs, [string, string, string]> = {
  default: ['test#0', 'test#1', 'test#2'],
  empty: ['test#0', 'test#1', 'test#2'],
  prefix: ['example#0', 'example#1', 'example#2'],
  offset: ['test#10', 'test#11', 'test#12'],
  delimiter: ['test@0', 'test@1', 'test@2'],
  prefixOffset: ['example#10', 'example#11', 'example#12'],
  prefixDelimiter: ['example@0', 'example@1', 'example@2'],
  offsetDelimiter: ['test@10', 'test@11', 'test@12'],
  all: ['example@10', 'example@11', 'example@12'],
};

const cases = Object.entries(inputs)
  .map((
    [key, input],
  ) => [input, expectations[key as keyof typeof inputs]]) as [
    TestNameOptions | undefined,
    [string, string, string],
  ][];

@TestFixture('testNameGenerator')
class _ {
  @Should('generate names from options')
  @TestCases(
    ...cases,
  )
  [TestNames.new](
    inputs: TestNameOptions | undefined,
    [gen1, gen2, gen3]: [string, string, string],
  ): void {
    const gen = testNameGenerator(inputs);

    assertEquals(gen.next().value, gen1);
    assertEquals(gen.next().value, gen2);
    assertEquals(gen.next().value, gen3);
  }

  @Should('override value when generating')
  [TestNames.new](): void {
    const gen = testNameGenerator();

    assertEquals(gen.next(25).value, 'test#0'); // start ,value is ignored
    assertEquals(gen.next(26).value, 'test#26'); // update index to 26
    assertEquals(gen.next().value, 'test#27'); // index is incremented by 1
  }
}
