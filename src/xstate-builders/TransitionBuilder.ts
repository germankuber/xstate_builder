
import { GenericTransition } from './types';

/**
 * Builder for creating individual state transitions in XState machines.
 * Allows fluent configuration of target, actions, guards, delays, and description.
 *
 * @template TState - The type of state identifiers
 * @template TAction - The type of action identifiers
 * @template TGuard - The type of guard identifiers
 *
 * @example
 * ```typescript
 * const transition = GenericTransitionBuilder.create<'success', 'log', 'isValid'>()
 *   .to('success')
 *   .withActions('log')
 *   .guardedBy('isValid')
 *   .withDelay(1000)
 *   .describedAs('Transition to success after validation and delay')
 *   .build();
 * ```
 */
export class GenericTransitionBuilder<TState, TAction, TGuard> {
  private transition: Partial<GenericTransition<TState, TAction, TGuard>> = {};

  /**
   * Creates a new instance of GenericTransitionBuilder.
   * @returns A new GenericTransitionBuilder instance
   */
  static create<TState, TAction, TGuard>() {
    return new GenericTransitionBuilder<TState, TAction, TGuard>();
  }

  /**
   * Sets the target state for this transition.
   * @param target - The state to transition to
   * @returns The builder instance for method chaining
   * @example
   * builder.to('success')
   */
  to(target: TState) {
    this.transition.target = target;
    return this;
  }

  /**
   * Adds one or more actions to execute during the transition.
   * @param actions - Action identifiers to execute
   * @returns The builder instance for method chaining
   * @example
   * builder.withActions('log', 'notify')
   */
  withActions(...actions: TAction[]) {
    this.transition.actions = actions;
    return this;
  }

  /**
   * Sets a guard condition for this transition.
   * The transition will only occur if the guard evaluates to true.
   * @param guard - The guard identifier
   * @returns The builder instance for method chaining
   * @example
   * builder.guardedBy('isValid')
   */
  guardedBy(guard: TGuard) {
    this.transition.guard = guard;
    return this;
  }

  /**
   * Adds a delay to the transition. The transition will occur after the specified delay.
   * @param delay - The delay in milliseconds or a named delay
   * @returns The builder instance for method chaining
   * @example
   * builder.withDelay(1000)
   */
  withDelay(delay: string | number) {
    this.transition.delay = delay;
    return this;
  }

  /**
   * Adds a human-readable description to the transition.
   * @param description - The description of the transition
   * @returns The builder instance for method chaining
   * @example
   * builder.describedAs('Transition to success after validation')
   */
  describedAs(description: string) {
    this.transition.description = description;
    return this;
  }

  /**
   * Builds and returns the complete transition configuration.
   * @returns The transition configuration object
   * @example
   * const config = builder.to('success').build();
   */
  build(): GenericTransition<TState, TAction, TGuard> {
    return this.transition as GenericTransition<TState, TAction, TGuard>;
  }
}
