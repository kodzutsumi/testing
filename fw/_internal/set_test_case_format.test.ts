// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Should,
  type TestDecorator,
  TestFixture,
  type TestMetadata,
  TestNames,
} from '@kz/testing/fw';

import { setTestCaseFormat } from './mod.ts';

let metadata: TestMetadata;

function inspect(): TestDecorator {
  return (target, context) => {
    metadata = setTestCaseFormat(target.name, '%d + %d = %d', context);
  };
}

class _TestClass {
  @inspect()
  static testMethod(): void {}
}

@TestFixture('setTestCaseFormat')
class _ {
  @Should('return case formatted metadata')
  [TestNames.new](): void {
    assertEquals(metadata.name, 'testMethod');
    assertEquals(metadata.caseFormat, '%d + %d = %d');
  }
}
