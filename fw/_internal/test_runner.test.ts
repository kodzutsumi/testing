// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertThrows } from '@std/assert';
import {
  Should,
  TestFixture,
  type TestFixtureCtor,
  type TestFixtureDecorator,
  TestNames,
} from '@kz/testing/fw';

import type { _createLabel } from './_create_label.ts';
import type { _TestSuiteSymbol } from './_constants.ts';
import { TestRunner } from './mod.ts';

let runner: TestRunner;

function inspect(): TestFixtureDecorator {
  return (target, context) => {
    runner = new TestRunner(target as TestFixtureCtor, context);
  };
}

@inspect()
class _TestClass {
}

@TestFixture('TestRunner')
class _ {
  @Should('error on no tests')
  [TestNames.new](): void {
    assertThrows(
      () => runner.executeTestFixture(),
      Error,
      'Test fixture "Test Class" has no tests.',
    );
  }
}
