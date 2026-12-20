// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Should,
  TestFixture,
  type TestFixtureDecorator,
  type TestFixtureMetadata,
  TestNames,
} from '@kz/testing/fw';

import { setTestFixtureLabel } from './mod.ts';

let metadata: TestFixtureMetadata;

function inspect(): TestFixtureDecorator {
  return (_, context) => {
    metadata = setTestFixtureLabel('Test', context);
  };
}

@inspect()
class _TestClass {}

@TestFixture('setTestFixtureLabel')
class _ {
  @Should('return labeled fixture metadata')
  [TestNames.new](): void {
    assertEquals(metadata, { label: 'Test' } as TestFixtureMetadata);
  }
}
