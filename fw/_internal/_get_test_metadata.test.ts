// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assert, assertEquals, assertInstanceOf } from '@std/assert';
import {
  Should,
  type TestDecorator,
  TestFixture,
  type TestFixtureDecorator,
  type TestLabel,
  type TestMetadata,
  TestNames,
} from '@kz/testing/fw';

import { _getTestMetadata } from './_get_test_metadata.ts';

let metadata: TestMetadata;
let metadata2: TestMetadata;
let error: Error;

function inspect(): TestDecorator {
  return (target, context) => {
    metadata = _getTestMetadata(target.name, context);
  };
}

function inspect2(): TestDecorator {
  return (target, context) => {
    metadata2 = _getTestMetadata(target.name, context);
  };
}

function inspectFixture(name: TestLabel): TestFixtureDecorator {
  return (_, context) => {
    metadata2 = _getTestMetadata(name, context);
  };
}

// deno-lint-ignore no-explicit-any
function inspectFail(): (target: any, context: DecoratorContext) => void {
  return (target, context) => {
    try {
      _getTestMetadata(target?.name ?? context.name, context);
    } catch (e) {
      error = e as Error;
    }
  };
}

class _TestClass {
  @inspect()
  static testMethod(): void {}
}

@inspectFixture('testMethod2')
class _FixtureTestClass {
  @inspect2()
  static testMethod2(): void {}
}

class _FailTestClass {
  @inspectFail()
  testMethod = 'fail';
}

@TestFixture('_getTestMetadata')
class _ {
  @Should('retrieve test metadata from test')
  [TestNames.new](): void {
    assertEquals(metadata.name, 'testMethod');
    assert(metadata.static);
  }

  @Should('retrieve test metadata from fixture')
  [TestNames.new](): void {
    assertEquals(metadata2.name, 'testMethod2');
    assert(metadata2.static);
  }

  @Should('throw error on invalid targets')
  [TestNames.new](): void {
    assertInstanceOf(error, Error);
    assertEquals(
      error.message,
      'Decorator can only be used on classes or methods.',
    );
  }
}
