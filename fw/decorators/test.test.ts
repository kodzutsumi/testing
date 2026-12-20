// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assert, assertEquals } from '@std/assert';
import { Test, TestFixture, TestNames, useInspect } from '@kz/testing/fw';

const IS_TRUE = true;

const [inspect, state] = useInspect.test();

@TestFixture('Test')
class _ {
  @Test()
  [TestNames.new](): void {
    assert(IS_TRUE);
  }

  @Test('named test')
  @inspect
  [TestNames.new](): void {
    const { label } = state.metadata;

    assertEquals(label, 'named test');
  }
}
