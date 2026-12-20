// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  createTestNameGenerator,
  Should,
  TestCases,
  TestFixture,
  type TestNameOptions,
  TestNames,
} from '@kz/testing/fw';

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

@TestFixture('createTestNameGenerator')
class _ {
  @Should('generate names from options')
  @TestCases(
    ...cases,
  )
  [TestNames.new](
    inputs: TestNameOptions | undefined,
    [gen1, gen2, gen3]: [string, string, string],
  ): void {
    const gen = createTestNameGenerator(inputs);

    assertEquals(gen.new, gen1);
    assertEquals(gen.new, gen2);
    assertEquals(gen.new, gen3);
  }
}
