
import { GenericStateTransitionDefinition, GenericTransition, createStateTransitions } from './types';

/**
 * Builder for defining a complete state with multiple event transitions in XState machines.
 * Allows fluent addition of event-to-transition mappings for a single state.
 *
 * @template TState - State identifier type
 * @template TEvent - Event identifier type
 * @template TAction - Action identifier type
 * @template TGuard - Guard identifier type
 *
 * @example
 * ```typescript
 * const step = GenericStepBuilder.create<'idle', 'START' | 'CANCEL', 'log', 'isValid'>('idle')
 *   .withTransitionDefinition('START', { target: 'loading', actions: ['log'] })
 *   .withTransitionDefinition('CANCEL', { target: 'cancelled' })
 *   .build();
 * ```
 */
export class GenericStepBuilder<TState, TEvent extends string | number | symbol, TAction, TGuard> {
  private stateName: TState;
  private transitionDefinitions: GenericStateTransitionDefinition<TEvent, TState, TAction, TGuard>[] = [];

  /**
   * Constructs a new GenericStepBuilder for a given state name.
   * @param stateName - The name/identifier of the state
   */
  constructor(stateName: TState) {
    this.stateName = stateName;
  }

  /**
   * Creates a new instance of GenericStepBuilder for a given state name.
   * @param stateName - The name/identifier of the state
   * @returns A new GenericStepBuilder instance
   */
  static create<TState, TEvent extends string | number | symbol, TAction, TGuard>(stateName: TState) {
    return new GenericStepBuilder<TState, TEvent, TAction, TGuard>(stateName);
  }

  /**
   * Adds a transition definition for a specific event.
   * @param event - The event name/identifier
   * @param transitions - One or more transition objects for this event
   * @returns The builder instance for method chaining
   * @example
   * builder.withTransitionDefinition('START', { target: 'loading' })
   */
  withTransitionDefinition(event: TEvent, ...transitions: GenericTransition<TState, TAction, TGuard>[]) {
    this.transitionDefinitions.push({
      event,
      transitions
    });
    return this;
  }

  /**
   * Builds and returns the event-to-transition mapping for this state.
   * @returns The event-to-transition mapping object
   * @example
   * const mapping = builder.withTransitionDefinition('START', {...}).build();
   */
  build() {
    return createStateTransitions(this.stateName, this.transitionDefinitions);
  }
}
