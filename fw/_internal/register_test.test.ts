// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assert, assertEquals } from '@std/assert';
import {
  Should,
  type TestDecorator,
  TestFixture,
  type TestMetadata,
  TestNames,
} from '@kz/testing/fw';

import { registerTest } from './mod.ts';

let metadata: TestMetadata;

function inspect(): TestDecorator {
  return (target, context) => {
    metadata = registerTest(target.name, context);
    registerTest('Example', context);
  };
}

class _TestClass {
  @inspect()
  static testMethod(): void {}
}

@TestFixture('registerTest')
class _ {
  @Should('return initial metadata')
  [TestNames.new](): void {
    assertEquals(metadata.name, 'testMethod');
    assert(metadata.static);
  }
}
