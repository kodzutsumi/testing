// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals, assertInstanceOf } from '@std/assert';
import {
  Should,
  TestFixture,
  type TestFixtureDecorator,
  type TestFixtureMetadata,
  TestNames,
} from '@kz/testing/fw';

import { _getTestFixtureMetadata } from './_get_test_fixture_metadata.ts';

let metadata: TestFixtureMetadata;
let error: Error;

function inspect(): TestFixtureDecorator {
  return (_, context) => {
    metadata = _getTestFixtureMetadata(context);
  };
}

function inspectFail(): (target: unknown, context: DecoratorContext) => void {
  return (_, context) => {
    try {
      _getTestFixtureMetadata(context);
    } catch (e) {
      error = e as Error;
    }
  };
}

@inspect()
class _TestClass {}

class _FailTestClass {
  @inspectFail()
  static testMethod = 'fail';
}

@TestFixture('_getTestFixtureMetadata')
class _ {
  @Should('retrieve fixture metadata')
  [TestNames.new](): void {
    assertEquals(metadata, {} as TestFixtureMetadata);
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
