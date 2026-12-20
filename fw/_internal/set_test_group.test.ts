// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Should,
  type TestDecorator,
  TestFixture,
  type TestMetadata,
  TestNames,
} from '@kz/testing/fw';

import { setTestGroup } from './mod.ts';

let metadata: TestMetadata;

function inspect(): TestDecorator {
  return (target, context) => {
    metadata = setTestGroup(target.name, 'label', context);
  };
}

class _TestClass {
  @inspect()
  static testMethod(): void {}
}

@TestFixture('setTestGroup')
class _ {
  @Should('return grouped test metadata')
  [TestNames.new](): void {
    assertEquals(metadata.name, 'testMethod');
    assertEquals(metadata.group, 'label');
  }
}
