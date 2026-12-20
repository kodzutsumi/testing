// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Should,
  type TestDecorator,
  TestFixture,
  type TestMetadata,
  TestNames,
} from '@kz/testing/fw';

import { addTestCase } from './mod.ts';

let metadata: TestMetadata;

function inspect(): TestDecorator {
  return (target, context) => {
    metadata = addTestCase(target.name, ['hello', 'world'], context);
  };
}

class _TestClass {
  @inspect()
  static testMethod(): void {}
}

@TestFixture('addTestCase')
class _ {
  @Should('add test case')
  [TestNames.new](): void {
    assertEquals(metadata.cases, [['hello', 'world']]);
  }
}
