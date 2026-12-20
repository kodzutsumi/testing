// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assert, assertEquals } from '@std/assert';
import { Should, TestFixture, TestNames, useInspect } from '@kz/testing/fw';

const IS_TRUE = true;

const [inspect, state] = useInspect.test();

@TestFixture('Should')
class _ {
  @Should('be true')
  @inspect
  [TestNames.new](): void {
    const { label } = state.metadata;
    assertEquals(label, 'should be true');

    assert(IS_TRUE);
  }
}
