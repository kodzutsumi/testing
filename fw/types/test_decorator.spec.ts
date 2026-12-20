// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  type TestDecorator,
  TestFixture,
  type TestMethod,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestDecorator')
class _ {
  @Test('custom decorator')
  [TestNames.new](): void {
    const testDecorator: TestDecorator = (
      _target: TestMethod,
      _context: ClassMethodDecoratorContext,
    ) => {};

    assertTypeIs<
      typeof testDecorator,
      TestDecorator
    >(IS_TRUE);
  }
}
