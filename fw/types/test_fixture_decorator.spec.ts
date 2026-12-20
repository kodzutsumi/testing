// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  TestFixture,
  type TestFixtureCtor,
  type TestFixtureDecorator,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestFixtureDecorator')
class _ {
  @Test('custom fixture decorator')
  [TestNames.new](): void {
    const testFixtureDecorator: TestFixtureDecorator = (
      _target: TestFixtureCtor,
      _context: ClassDecoratorContext,
    ) => {};

    assertTypeIs<
      typeof testFixtureDecorator,
      TestFixtureDecorator
    >(IS_TRUE);
  }
}
