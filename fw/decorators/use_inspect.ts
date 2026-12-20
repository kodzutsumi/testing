// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { _getTestFixtureMetadata } from '../_internal/_get_test_fixture_metadata.ts';
import { _getTestMetadata } from '../_internal/_get_test_metadata.ts';
import type {
  TestDecorator,
  TestFixtureCtor,
  TestFixtureDecorator,
  TestFixtureMetadata,
  TestInspector,
  TestMetadata,
  TestMethod,
} from '../types/mod.ts';

/**
 * Provides decorators to inspect test fixtures and test methods.
 *
 * @example Inspecting test fixtures
 * ```ts ignore nested-test
 * import { assertEquals } from '@std/assert';
 * import {
 *   Should,
 *   TestFixture,
 *   TestNames,
 *   useInspect,
 * } from '@kz/testing/fw';
 *
 * const [inspectFixture, fixtureState] = useInspect.fixture();
 *
 * @TestFixture('Example')
 * @inspectFixture
 * class _ {
 *   @Should('test fixture')
 *   [TestNames.new](): void {
 *     const inspectMetadata = fixtureState.metadata;
 *
 *     assertEquals(typeof inspectMetadata, 'object');
 *     assertEquals(inspectMetadata?.label, 'Example');
 *   }
 * }
 * ```
 *
 * @example Inspecting tests
 * ```ts ignore nested-test
 * import { assertEquals } from '@std/assert';
 * import {
 *   Should,
 *   TestFixture,
 *   TestNames,
 *   useInspect,
 * } from '@kz/testing/fw';
 *
 * const [inspectTest1, testState1] = useInspect.test();
 * const [inspectTest2, testState2] = useInspect.test();
 *
 * @TestFixture('Example')
 * class _ {
 *   @Should('be a test')
 *   @inspectTest1
 *   [TestNames.new](): void {
 *     const inspectMetadata = testState1.metadata;
 *
 *     assertEquals(typeof inspectMetadata, 'object');
 *     assertEquals(inspectMetadata?.label, 'should be a test');
 *   }
 *
 *   @Should('be another test')
 *   @inspectTest2
 *   [TestNames.new](): void {
 *     const inspectMetadata = testState2.metadata;
 *
 *     assertEquals(typeof inspectMetadata, 'object');
 *     assertEquals(inspectMetadata?.label, 'should be another test');
 *   }
 * }
 * ```
 */
export const useInspect: TestInspector = {
  /**
   * Returns a decorator that can be applied to a test fixture class to inspect its metadata.
   *
   * @returns A tuple containing the test fixture decorator and an object with the fixture metadata.
   */
  fixture(): [TestFixtureDecorator, { metadata: TestFixtureMetadata }] {
    const state = {} as { metadata: TestFixtureMetadata };

    /**
     * Inspects the metadata of the test fixture class being decorated.
     *
     * @param _target The test fixture class being decorated.
     * @param context The decorator context for the test fixture class.
     */
    function inspectTestFixture(
      _target: TestFixtureCtor,
      context: ClassDecoratorContext,
    ): void {
      state.metadata = _getTestFixtureMetadata(context);
    }

    return [inspectTestFixture, {
      get metadata() {
        return state.metadata;
      },
    }];
  },
  /**
   * Returns a decorator that can be applied to a test method to inspect its metadata.
   *
   * @returns A tuple containing the test method decorator and an object with the test metadata.
   */
  test<Args extends unknown[] = unknown[]>(): [
    TestDecorator<Args>,
    { metadata: TestMetadata<Args> },
  ] {
    const state = {} as { metadata: TestMetadata<Args> };

    /**
     * Inspects the metadata of the test method being decorated.
     *
     * @template Args The argument types of the test method.
     * @param target The test method being decorated.
     * @param context The decorator context for the test method.
     */
    function inspectTest(
      target: TestMethod<Args>,
      context: ClassMethodDecoratorContext,
    ): void {
      const name = context.name ?? target.name;

      state.metadata = _getTestMetadata(name, context) as TestMetadata<Args>;
    }

    return [inspectTest, {
      get metadata() {
        return state.metadata;
      },
    }];
  },
} as const;
