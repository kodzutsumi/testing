// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import { Should, TestFixture, TestNames } from '@kz/testing/fw';

import { _createLabel } from './_create_label.ts';

@TestFixture('_createLabel')
class _ {
  @Should('replace hyphens with spaces')
  [TestNames.new](): void {
    assertEquals(_createLabel('test-label'), 'Test label');
  }

  @Should('replace underscores with spaces')
  [TestNames.new](): void {
    assertEquals(_createLabel('test_label'), 'Test label');
  }

  @Should('capitalize the first letter')
  [TestNames.new](): void {
    assertEquals(_createLabel('test-label'), 'Test label');
  }

  @Should('handle camelCase')
  [TestNames.new](): void {
    assertEquals(_createLabel('testLabel'), 'Test Label');
  }
}
