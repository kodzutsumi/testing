// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Should,
  TestFixture,
  type TestFixtureDecorator,
  type TestFixtureMetadata,
  TestNames,
} from '@kz/testing/fw';

import { setTestFixtureName } from './mod.ts';

let metadata: TestFixtureMetadata;

function inspect(): TestFixtureDecorator {
  return (target, context) => {
    metadata = setTestFixtureName(target.name, context);
    setTestFixtureName('Example', context);
  };
}

@inspect()
class _TestClass {}

@TestFixture('setTestFixtureName')
class _ {
  @Should('return named fixture metadata')
  [TestNames.new](): void {
    assertEquals(metadata, { name: 'Example' } as TestFixtureMetadata);
  }
}
