// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { sprintf } from '@std/fmt/printf';
import {
  TestEvent,
  type TestFixtureCtor,
  type TestLabel,
  type TestMetadata,
} from '../types/mod.ts';
import { _createLabel } from './_create_label.ts';
import { _getTestFixtureMetadata } from './_get_test_fixture_metadata.ts';
import { _getTestMetadata } from './_get_test_metadata.ts';

/**
 * The default test group.
 */
const DEFAULT_TEST_GROUP = 'default';

/**
 * The test runner responsible for executing test fixtures and tests and
 * managing test fixture events and test groups.
 */
export class TestRunner {
  /**
   * The target test fixture constructor.
   */
  #target: TestFixtureCtor;

  /**
   * The decorator context associated with the test fixture.
   */
  #context: DecoratorContext;

  /**
   * Creates a new instance of the test runner for the specified test fixture and context.
   *
   * @param target The test fixture constructor.
   * @param context The decorator context associated with the test fixture.
   */
  constructor(
    target: TestFixtureCtor,
    context: DecoratorContext,
  ) {
    this.#target = target;
    this.#context = context;
  }

  /**
   * Groups the provided tests by their respective test groups.
   *
   * @param tests The tests to be grouped by their respective test groups.
   * @returns A map where the keys are test group labels and the values are arrays of test labels belonging to each group.
   */
  #groupTests(
    tests: Record<TestLabel, TestMetadata>,
  ): Map<TestLabel, TestLabel[]> {
    const grouped = new Map<TestLabel, TestLabel[]>([[
      DEFAULT_TEST_GROUP,
      [],
    ]]);

    for (const [id, test] of Object.entries(tests ?? {})) {
      const groupLabel = test.group ?? DEFAULT_TEST_GROUP;

      if (!grouped.has(groupLabel)) {
        grouped.set(groupLabel, []);
      }

      grouped.get(groupLabel)?.push(id);
    }

    return grouped;
  }

  /**
   * Executes the test fixture, including all its tests and test groups.
   */
  public executeTestFixture(): void {
    const context = this.#context;
    const { name, tests, label } = _getTestFixtureMetadata(context);
    const groupedTests = this.#groupTests(tests);
    const display = (label ?? _createLabel(name ?? context.name))
      .toString();

    if (!Object.keys(tests ?? {}).length) {
      throw new Error(`Test fixture "${display}" has no tests.`);
    }

    Deno.test(display, async (t) => {
      await this.#triggerEvent(TestEvent.BeforeAll);

      if (groupedTests.size > 1) {
        await this.#executeGroupedTests(t, groupedTests);
      } else {
        await this.#executeTests(t, tests);
      }
      await this.#triggerEvent(TestEvent.AfterAll);
    });
  }

  /**
   * Executes the grouped tests within the test fixture.
   *
   * @param testContext The Deno test context.
   * @param groupedTests The map of grouped tests to be executed.
   * @returns A promise that resolves once all grouped tests have been executed.
   */
  async #executeGroupedTests(
    testContext: Deno.TestContext,
    groupedTests: Map<TestLabel, TestLabel[]>,
  ): Promise<void> {
    const context = this.#context;

    for await (const [groupLabel, testIds] of groupedTests.entries()) {
      if (testIds.length === 0) {
        continue;
      }

      await testContext.step(groupLabel.toString(), async (tt) => {
        for await (const id of testIds) {
          const testMetadata = _getTestMetadata(id, context);
          await this.#executeTest(tt, testMetadata);
        }
      });
    }
  }

  /**
   * Executes an individual test, including its test cases if any.
   *
   * @param testContext The Deno test context.
   * @param test The metadata of the test to be executed.
   * @returns A promise that resolves once the test has been executed.
   */
  async #executeTest(
    testContext: Deno.TestContext,
    test: TestMetadata,
  ): Promise<void> {
    const target = this.#target;
    const { name, static: isStatic, cases, label, caseFormat } = test;
    const testDisplay = (label ?? _createLabel(name)).toString();

    if (cases?.length) {
      await testContext.step(testDisplay, async (tt) => {
        const fn = ((isStatic ? target : target.prototype) as unknown as Record<
          typeof name,
          (...args: unknown[]) => unknown
        >)[name];
        const bindTo = isStatic ? target : new target();

        for await (const [caseId, testCase] of cases.entries()) {
          const caseLabel = caseFormat
            ? sprintf(caseFormat, ...testCase)
            : `case ${caseId + 1}`;

          await tt.step(caseLabel, async () => {
            await this.#triggerEvent(TestEvent.BeforeEach);
            await fn.call(bindTo, ...testCase);
            await this.#triggerEvent(TestEvent.AfterEach);
          });
        }
        return;
      });
    } else {
      await testContext.step(testDisplay, async () => {
        const fn = ((isStatic ? target : target.prototype) as unknown as Record<
          typeof name,
          (...args: unknown[]) => unknown
        >)[name];
        const bindTo = isStatic ? target : new target();

        await this.#triggerEvent(TestEvent.BeforeEach);
        await fn.call(bindTo);
        await this.#triggerEvent(TestEvent.AfterEach);
      });
    }
  }

  /**
   * Executes multiple tests within the test fixture.
   *
   * @param testContext The Deno test context.
   * @param tests The record of tests to be executed.
   * @returns A promise that resolves once all tests have been executed.
   */
  async #executeTests(
    testContext: Deno.TestContext,
    tests: Record<TestLabel, TestMetadata>,
  ): Promise<void> {
    for await (const [_, test] of Object.entries(tests)) {
      await this.#executeTest(testContext, test);
    }
  }

  /**
   * Triggers the specified test event, executing all associated event handlers.
   *
   * @param event The test event to be triggered.
   * @returns A promise that resolves once the event handlers have been executed.
   */
  async #triggerEvent(event: TestEvent): Promise<void> {
    const target = this.#target;
    const context = this.#context;
    const { events } = _getTestFixtureMetadata(context);

    if (!events) {
      return;
    }

    const handlers = events.filter((handler) => handler.event === event);

    for await (const handler of handlers) {
      const { name, static: isStatic } = handler;
      const fn = ((isStatic ? target : target.prototype) as unknown as Record<
        typeof name,
        (...args: unknown[]) => unknown
      >)[name];
      const bindTo = isStatic ? target : new target();

      await fn.call(bindTo);
    }
  }
}
