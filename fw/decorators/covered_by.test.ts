// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals, assertFalse } from '@std/assert';
import { CoveredBy, TestFixture, TestNames, useInspect } from '@kz/testing/fw';

const IS_FALSE = false;

const [inspect, state] = useInspect.test();

@TestFixture('CoveredBy')
class _ {
  @CoveredBy('example', 'other-test')
  @inspect
  [TestNames.new](): void {
    const { label } = state.metadata;

    assertEquals(label, 'should be covered by: example, other-test');
    assertFalse(IS_FALSE);
  }
}
