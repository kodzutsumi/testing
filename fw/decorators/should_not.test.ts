// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals, assertFalse } from '@std/assert';
import { ShouldNot, TestFixture, TestNames, useInspect } from '@kz/testing/fw';

const IS_FALSE = false;

const [inspect, state] = useInspect.test();

@TestFixture('ShouldNot')
class _ {
  @ShouldNot('be true')
  @inspect
  [TestNames.new](): void {
    const { label } = state.metadata;

    assertEquals(label, 'should not be true');
    assertFalse(IS_FALSE);
  }
}
