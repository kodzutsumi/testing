// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  Test,
  TestEvent,
  type TestEventHandler,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('TestEventHandler')
class _ {
  @Test('custom event handler')
  [TestNames.new](): void {
    const testEventHandler: TestEventHandler = {
      event: TestEvent.AfterAll,
      name: 'test',
      static: false,
    };

    assertTypeIs<
      typeof testEventHandler,
      TestEventHandler
    >(IS_TRUE);
  }
}
