// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Represents the different events that can occur during the lifecycle of a test.
 */
export enum TestEvent {
  /**
   * Event triggered before all tests in the fixture are executed.
   */
  BeforeAll,

  /**
   * Event triggered after all tests in the fixture have been executed.
   */
  AfterAll,

  /**
   * Event triggered before each individual test is executed.
   */
  BeforeEach,

  /**
   * Event triggered after each individual test has been executed.
   */
  AfterEach,
}
