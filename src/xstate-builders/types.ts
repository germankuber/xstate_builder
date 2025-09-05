
/**
 * Generic transition type for XState Builder Pattern.
 * Can be reused in any application to describe a transition.
 *
 * @template TState - The type representing state names
 * @template TAction - The type representing actions
 * @template TGuard - The type representing guards
 */
export type GenericTransition<TState, TAction, TGuard> = {
  /** Target state for the transition */
  target?: TState;
  /** Actions to execute during the transition */
  actions?: TAction[];
  /** Guard condition for the transition */
  guard?: TGuard;
  /** Optional delay for the transition */
  delay?: string | number;
  /** Optional description for the transition */
  description?: string;
};

/**
 * Definition of a state transition for a given event.
 *
 * @template TEvent - The type representing event names
 * @template TState - The type representing state names
 * @template TAction - The type representing actions
 * @template TGuard - The type representing guards
 */
export type GenericStateTransitionDefinition<TEvent, TState, TAction, TGuard> = {
  /** The event that triggers the transition(s) */
  event: TEvent;
  /** The list of transitions for the event */
  transitions: GenericTransition<TState, TAction, TGuard>[];
};

/**
 * Creates a mapping of state transitions for a given state and event definitions.
 *
 * @template TEvent - The type representing event names
 * @template TState - The type representing state names
 * @template TAction - The type representing actions
 * @template TGuard - The type representing guards
 * @param stateName - The name of the state
 * @param definitions - The array of event/transition definitions
 * @returns A record mapping each event to its transition(s)
 * @example
 * ```typescript
 * const transitions = createStateTransitions('idle', [
 *   { event: 'START', transitions: [{ target: 'running' }] },
 *   { event: 'STOP', transitions: [{ target: 'stopped' }] }
 * ]);
 * ```
 */
export function createStateTransitions<TEvent extends string | number | symbol, TState, TAction, TGuard>(
  stateName: TState,
  definitions: GenericStateTransitionDefinition<TEvent, TState, TAction, TGuard>[]
) {
  const result: Record<TEvent, any> = {} as Record<TEvent, any>;
  
  for (const def of definitions) {
    if (def.transitions.length === 1) {
      // If there is only one transition, assign it directly
      result[def.event] = def.transitions[0];
    } else {
      // If there are multiple transitions, assign the array
      result[def.event] = def.transitions;
    }
  }
  
  return result;
}
