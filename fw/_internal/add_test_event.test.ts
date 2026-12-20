// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  Should,
  TestEvent,
  TestFixture,
  type TestFixtureDecorator,
  type TestFixtureMetadata,
  TestNames,
} from '@kz/testing/fw';

import { addTestEvent } from './mod.ts';

let metadata: TestFixtureMetadata;

function inspect(): TestFixtureDecorator {
  return (_, context) => {
    metadata = addTestEvent({
      event: TestEvent.BeforeAll,
      name: 'beforeAll',
      static: true,
    }, context);
    addTestEvent({
      event: TestEvent.AfterAll,
      name: 'afterAll',
      static: true,
    }, context);
  };
}

@inspect()
class _TestClass {}

@TestFixture('addTestEvent')
class _ {
  @Should('have events')
  [TestNames.new](): void {
    assertEquals(metadata.events?.length, 2);
  }

  @Should('have correct events')
  [TestNames.new](): void {
    assertEquals(
      metadata.events?.filter((e) => e.event === TestEvent.BeforeAll)
        .length,
      1,
    );
    assertEquals(
      metadata.events?.filter((e) => e.event === TestEvent.AfterAll).length,
      1,
    );
  }
}
