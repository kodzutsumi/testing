// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import {
  AfterAll,
  AfterEach,
  BeforeAll,
  BeforeEach,
  Test,
  TestCase,
  TestCases,
  TestFixture,
  TestNames,
  useInspect,
} from '@kz/testing/fw';

let message = 'beforeAll';
let testCalls = 0;

const [inspect, state] = useInspect.fixture();
const [inspect2, state2] = useInspect.fixture();
const [inspect3, state3] = useInspect.fixture();

@TestFixture()
class _TestFixture {
  @BeforeAll()
  beforeAll(): void {
    assertEquals(message, 'beforeAll');
    message = 'beforeEach';
  }

  @BeforeEach()
  beforeEach(): void {
    assertEquals(message, 'beforeEach');
    message = 'test';
  }

  @Test()
  @TestCase(3)
  @TestCases([6], [9], [12])
  [TestNames.new](_: number): void {
    assertEquals(message, 'test');

    message = 'afterEach';
    testCalls++;
  }

  @AfterEach()
  afterEach(): void {
    assertEquals(message, 'afterEach');
    message = testCalls < 4 ? 'beforeEach' : 'afterAll';
  }

  @AfterAll()
  afterAll(): void {
    assertEquals(message, 'afterAll');
  }
}

@TestFixture()
@inspect
class _TestFixtureMetadata {
  @Test()
  [TestNames.new](): void {
    const { name, label } = state.metadata;

    assertEquals(label, undefined);
    assertEquals(name, '_TestFixtureMetadata');
  }
}

@TestFixture('TestFixture')
@inspect2
class _ {
  @Test()
  [TestNames.new](): void {
    const { name, label } = state2.metadata;

    assertEquals(label, 'TestFixture');
    assertEquals(name, '_');
  }
}

@TestFixture(Symbol.for('testing'))
@inspect3
class __ {
  @Test()
  [TestNames.new](): void {
    const { label } = state3.metadata;

    assertEquals(label, Symbol.for('testing'));
  }
}
