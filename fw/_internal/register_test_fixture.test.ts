// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Should,
  TestFixture,
  type TestFixtureDecorator,
  type TestFixtureMetadata,
  TestNames,
} from '@kz/testing/fw';

import { registerTestFixture } from './mod.ts';

let metadata: TestFixtureMetadata;

function inspect(): TestFixtureDecorator {
  return (target, context) => {
    metadata = registerTestFixture(target.name, context);
    registerTestFixture('Example', context);
  };
}

@inspect()
class _TestClass {}

@TestFixture('registerTestFixture')
class _ {
  @Should('have initial fixture metadata')
  [TestNames.new](): void {
    assertEquals(metadata, { name: '_TestClass' } as TestFixtureMetadata);
  }
}
