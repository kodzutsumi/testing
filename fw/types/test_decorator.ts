// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TestMethod } from './test_method.ts';

/**
 * Represents a decorator for test methods.
 *
 * @template Args The types of the arguments for the test method.
 * @param target The test method being decorated.
 * @param context The context of the class method decorator.
 */
export type TestDecorator<Args extends unknown[] = unknown[]> = (
  target: TestMethod<Args>,
  context: ClassMethodDecoratorContext,
) => void;
