// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  assertTypeIs,
  assertTypeIsAny,
  assertTypeIsUnknown,
} from '@kz/testing/types';
import { createGroups, Test, TestFixture, TestNames } from '@kz/testing/fw';

const IS_TRUE = true;
const IS_FALSE = false;

type Types = {
  unknown: unknown;
  string: string;
};

const groups = createGroups<Types>({
  unknown: 'unknown',
  string: 'string',
});

@TestFixture('Example')
class _ {
  @groups.unknown
  @Test('should be false')
  [TestNames.new](): void {
    assertTypeIsAny<Types['unknown']>(IS_FALSE);
  }

  @groups.unknown
  @Test('should be true')
  [TestNames.new](): void {
    assertTypeIsUnknown<Types['unknown']>(IS_TRUE);
  }

  @groups.unknown
  @Test('should be false')
  [TestNames.new](): void {
    assertTypeIs<Types['unknown'], string>(IS_FALSE);
  }

  @groups.string
  @Test('should be false')
  [TestNames.new](): void {
    assertTypeIsAny<Types['string']>(IS_FALSE);
  }

  @groups.string
  @Test('should be false')
  [TestNames.new](): void {
    assertTypeIsUnknown<Types['string']>(IS_FALSE);
  }

  @groups.string
  @Test('should be true')
  [TestNames.new](): void {
    assertTypeIs<Types['string'], string>(IS_TRUE);
  }
}
