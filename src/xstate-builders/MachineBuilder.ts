import { createMachine } from 'xstate';

/**
 * Generic builder for creating complete XState machines with full TypeScript support.
 * Provides a fluent API for defining machine configuration, states, actions, guards,
 * actors, and other machine features.
 * 
 * @template TContext - The type of the machine's context
 * @template TEvent - The type of events the machine handles
 * @template TState - The type of state names
 * @template TAction - The type of action names
 * @template TGuard - The type of guard names
 * 
 * @example
 * ```typescript
 * const machine = GenericMachineBuilder.create('userMachine')
 *   .withInitialState('idle')
 *   .withContext({ user: null, loading: false })
 *   .withStates(statesBuilder.build())
 *   .withActions(actionsBuilder.build())
 *   .build();
 * ```
 */
export class GenericMachineBuilder<
  TContext, 
  TEvent, 
  TState extends string | number | symbol, 
  TAction extends string | number | symbol, 
  TGuard extends string | number | symbol
> {
  private config: any = {};
  private implementations: any = {};

  constructor(id: string) {
    this.config.id = id;
  }

  /**
   * Creates a new instance of GenericMachineBuilder with the specified machine ID.
   * @param id - The unique identifier for this state machine
   * @returns A new GenericMachineBuilder instance
   */
  static create<
    TContext, 
    TEvent, 
    TState extends string | number | symbol, 
    TAction extends string | number | symbol, 
    TGuard extends string | number | symbol
  >(id: string) {
    return new GenericMachineBuilder<TContext, TEvent, TState, TAction, TGuard>(id);
  }

  /**
   * Sets the initial state for this machine. This is the state the machine
   * will start in when it's first created.
   * @param initialState - The name of the initial state
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withInitialState('idle')
   * ```
   */
  withInitialState(initialState: TState) {
    this.config.initial = initialState;
    return this;
  }

  withContext(context: TContext) {
    this.config.context = context;
    return this;
  }

  withTypes<TTypedContext = TContext, TTypedEvent = TEvent>() {
    this.config.types = {} as {
      context: TTypedContext;
      events: TTypedEvent;
    };
    return this;
  }

  withStates(states: Record<TState, any>) {
    this.config.states = states;
    return this;
  }

  withActions(actions: Record<TAction, any>) {
    this.implementations.actions = actions;
    return this;
  }

  withGuards(guards: Record<TGuard, any>) {
    this.implementations.guards = guards;
    return this;
  }

  build() {
    
    if (Object.keys(this.implementations).length > 0) {
      const machine = createMachine(this.config, this.implementations);
      return machine;
    }
    const machine = createMachine(this.config);
    return machine;
  }
}
