// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Should,
  type TestDecorator,
  TestFixture,
  type TestMetadata,
  TestNames,
} from '@kz/testing/fw';

import { setTestName } from './mod.ts';

let metadata: TestMetadata;

function inspect(): TestDecorator {
  return (target, context) => {
    metadata = setTestName(target.name, target.name, context);
    setTestName(target.name, 'Example', context);
  };
}

class _TestClass {
  @inspect()
  [TestNames.new](): void {}
}

@TestFixture('setTestName')
class _ {
  @Should('return named metadata')
  [TestNames.new](): void {
    assertEquals(metadata.name, 'Example');
    assertEquals(metadata.label, undefined);
  }
}
