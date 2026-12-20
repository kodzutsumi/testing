// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import { Should, TestFixture, TestNames, useInspect } from '@kz/testing/fw';

const [inspectFixture, fixtureState] = useInspect.fixture();
const [inspectTest1, testState1] = useInspect.test();
const [inspectTest2, testState2] = useInspect.test();

@TestFixture('useInspect')
@inspectFixture
class _ {
  @Should('test fixture')
  [TestNames.new](): void {
    const inspectMetadata = fixtureState.metadata;

    assertEquals(typeof inspectMetadata, 'object');
    assertEquals(inspectMetadata?.label, 'useInspect');
  }

  @Should('be a test')
  @inspectTest1
  [TestNames.new](): void {
    const inspectMetadata = testState1.metadata;

    assertEquals(typeof inspectMetadata, 'object');
    assertEquals(inspectMetadata?.label, 'should be a test');
  }

  @Should('be another test')
  @inspectTest2
  [TestNames.new](): void {
    const inspectMetadata = testState2.metadata;

    assertEquals(typeof inspectMetadata, 'object');
    assertEquals(inspectMetadata?.label, 'should be another test');
  }
}
