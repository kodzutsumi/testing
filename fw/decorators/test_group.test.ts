// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assert, assertEquals } from '@std/assert';
import {
  Test,
  TestFixture,
  TestGroup,
  TestNames,
  useInspect,
} from '@kz/testing/fw';

const [inspect, state] = useInspect.test();

@TestFixture('TestGroup')
class _ {
  @Test()
  @TestGroup('Test Group')
  @inspect
  [TestNames.new](): void {
    const { group } = state.metadata;

    assert(group, 'Test Group');
  }

  @Test()
  @TestGroup(Symbol.for('testing'))
  @inspect
  [TestNames.new](): void {
    const { group } = state.metadata;

    assertEquals(group, Symbol.for('testing'));
  }
}
