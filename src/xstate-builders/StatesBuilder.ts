
/**
 * Builder for defining a collection of states for XState machines.
 * Allows fluent addition of named state configurations.
 *
 * @template TState - The type of state identifiers
 *
 * @example
 * ```typescript
 * const states = GenericStatesBuilder.create<'idle' | 'loading' | 'success'>()
 *   .withState('idle', { on: { START: 'loading' } })
 *   .withState('loading', { on: { SUCCESS: 'success' } })
 *   .withState('success', { type: 'final' })
 *   .build();
 * ```
 */
export class GenericStatesBuilder<TState extends string | number | symbol> {
  private states: Record<TState, any> = {} as Record<TState, any>;

  /**
   * Creates a new instance of GenericStatesBuilder.
   * @returns A new GenericStatesBuilder instance
   */
  static create<TState extends string | number | symbol>() {
    return new GenericStatesBuilder<TState>();
  }

  /**
   * Adds a state configuration to the collection.
   * @param stateName - The name/identifier of the state
   * @param stateConfig - The configuration object for the state
   * @returns The builder instance for method chaining
   * @example
   * builder.withState('idle', { on: { START: 'loading' } })
   */
  withState(stateName: TState, stateConfig: any) {
    this.states[stateName] = stateConfig;
    return this;
  }

  /**
   * Builds and returns the complete states collection.
   * @returns The states object
   * @example
   * const states = builder.withState('idle', {...}).build();
   */
  build() {
    return this.states;
  }
}
