// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  type TestDecorator,
  TestFixture,
  type TestFixtureCtor,
  type TestFixtureDecorator,
  type TestFixtureMetadata,
  type TestInspector,
  type TestMetadata,
  type TestMethod,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestInspector')
class _ {
  @Test('custom test inspector')
  [TestNames.new](): void {
    const testInspector: TestInspector = {
      fixture(): [TestFixtureDecorator, { metadata: TestFixtureMetadata }] {
        return [
          (_target: TestFixtureCtor, _context: ClassDecoratorContext) => {},
          {
            metadata: {
              name: 'test',
              tests: {},
              events: [],
              label: Symbol('test'),
            },
          },
        ];
      },
      test<Args extends unknown[] = unknown[]>(): [
        TestDecorator<Args>,
        { metadata: TestMetadata<Args> },
      ] {
        return [
          (
            _target: TestMethod<Args>,
            _context: ClassMethodDecoratorContext,
          ) => {},
          { metadata: { name: 'test', static: false, cases: [] } },
        ];
      },
    };

    assertTypeIs<
      typeof testInspector,
      TestInspector
    >(IS_TRUE);
  }
}
