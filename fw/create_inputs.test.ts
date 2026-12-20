// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { assertEquals } from '@std/assert';
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';

const inputs = createInputs({
  input1: ['john', 'smith'],
  input2: ['jane', 'doe'],
});

function createEmail(firstName: string, lastName: string): string {
  const initial = firstName.charAt(0);
  const email = `${initial}${lastName}@example.com`.toLowerCase();

  return email;
}

@TestFixture('Example')
class _ {
  @inputs.input1.Should('be jsmith@example.com')
  [TestNames.new](): void {
    const email = createEmail('john', 'smith');

    assertEquals(email, 'jsmith@example.com');
  }

  @inputs.input2.Should('be jdoe@example.com')
  [TestNames.new](): void {
    const email = createEmail('jane', 'doe');

    assertEquals(email, 'jdoe@example.com');
  }
}
