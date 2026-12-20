// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestFixtureCtor } from './test_fixture_ctor.ts';

/**
 * Represents a decorator for test fixtures.
 *
 * @param target The constructor of the test fixture.
 * @param context The context of the class decorator.
 */
export type TestFixtureDecorator = (
  target: TestFixtureCtor,
  context: ClassDecoratorContext,
) => void;
