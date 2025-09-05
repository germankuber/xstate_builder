import { StateValue } from 'xstate';

/**
 * Builder for creating individual parallel regions within parallel states.
 * Each region represents an independent state machine that runs simultaneously
 * with other regions in the same parallel state.
 * 
 * @example
 * ```typescript
 * const dataRegion = GenericParallelRegionBuilder.create()
 *   .withInitial('loading')
 *   .withStates(dataStates)
 *   .build();
 * ```
 */
export class GenericParallelRegionBuilder {
  private regionConfig: any = {};

  /**
   * Creates a new instance of GenericParallelRegionBuilder.
   * @returns A new GenericParallelRegionBuilder instance
   */
  static create(): GenericParallelRegionBuilder {
    return new GenericParallelRegionBuilder();
  }

  /**
   * Sets the initial state for this parallel region. This is the state
   * the region will start in when the parallel state is entered.
   * @param initial - The name of the initial state for this region
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withInitial('idle')
   * ```
   */
  withInitial(initial: string): this {
    this.regionConfig.initial = initial;
    return this;
  }

  /**
   * Sets the states that belong to this parallel region. Each region
   * operates as an independent state machine with its own states.
   * @param states - Configuration object defining the states for this region
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * const regionStates = {
   *   idle: { on: { START: 'loading' } },
   *   loading: { on: { SUCCESS: 'loaded', ERROR: 'error' } },
   *   loaded: { on: { REFRESH: 'loading' } },
   *   error: { on: { RETRY: 'loading' } }
   * };
   * builder.withStates(regionStates)
   * ```
   */
  withStates(states: any): this {
    this.regionConfig.states = states;
    return this;
  }

  /**
   * Sets the state type for this parallel region. Different types provide
   * different behaviors and capabilities within the region.
   * @param type - The type of state this region represents
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withType('compound') // For hierarchical states
   * builder.withType('parallel') // For nested parallel regions
   * ```
   */
  withType(type: 'atomic' | 'compound' | 'parallel' | 'final' | 'history'): this {
    this.regionConfig.type = type;
    return this;
  }

  /**
   * Adds entry actions to the region. These actions are executed
   * when the parallel state containing this region is entered.
   * @param actions - One or more action names to execute on entry
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withEntry('initializeData', 'startTimer')
   * ```
   */
  withEntry(...actions: string[]): this {
    if (!this.regionConfig.entry) {
      this.regionConfig.entry = [];
    }
    this.regionConfig.entry.push(...actions);
    return this;
  }

  /**
   * Adds exit actions to the region. These actions are executed
   * when the parallel state containing this region is exited.
   * @param actions - One or more action names to execute on exit
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withExit('cleanup', 'saveData')
   * ```
   */
  withExit(...actions: string[]): this {
    if (!this.regionConfig.exit) {
      this.regionConfig.exit = [];
    }
    this.regionConfig.exit.push(...actions);
    return this;
  }

  /**
   * Adds multiple tags to the region. Tags are used for identifying
   * and querying states within the state machine.
   * @param tags - One or more tag names to assign to this region
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withTags('visible', 'data-region', 'user-interface')
   * ```
   */
  withTags(...tags: string[]): this {
    if (!this.regionConfig.tags) {
      this.regionConfig.tags = [];
    }
    this.regionConfig.tags.push(...tags);
    return this;
  }

  /**
   * Adds a single tag to the region. Tags are used for identifying
   * and querying states within the state machine.
   * @param tag - A tag name to assign to this region
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withTag('active-region')
   * ```
   */
  withTag(tag: string): this {
    if (!this.regionConfig.tags) {
      this.regionConfig.tags = [];
    }
    this.regionConfig.tags.push(tag);
    return this;
  }

  /**
   * Sets metadata for the region. Metadata provides additional
   * information about the region that can be used by tooling or analysis.
   * @param meta - Object containing metadata key-value pairs
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withMeta({
   *   description: 'Data loading region',
   *   priority: 'high',
   *   version: '1.0'
   * })
   * ```
   */
  withMeta(meta: Record<string, any>): this {
    this.regionConfig.meta = meta;
    return this;
  }

  /**
   * Sets a description for the region. This provides human-readable
   * documentation about the purpose and behavior of this region.
   * @param description - A descriptive text for this region
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withDescription('Handles user authentication flow')
   * ```
   */
  withDescription(description: string): this {
    this.regionConfig.description = description;
    return this;
  }

  /**
   * Adds a transition to the region. This creates an event handler
   * that can transition the region to a different state.
   * @param event - The event name that triggers the transition
   * @param target - The target state to transition to
   * @param actions - Optional actions to execute during the transition
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withTransition('SUBMIT', 'submitting', ['validateForm', 'sendData'])
   * ```
   */
  withTransition(event: string, target: string, actions?: string[]): this {
    if (!this.regionConfig.on) {
      this.regionConfig.on = {};
    }
    this.regionConfig.on[event] = {
      target,
      ...(actions && actions.length > 0 && { actions })
    };
    return this;
  }

  /**
   * Configures this region as a final state. Final states indicate
   * the completion of the region's state machine.
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.asFinalState()
   * ```
   */
  asFinalState(): this {
    this.regionConfig.type = 'final';
    return this;
  }

  /**
   * Configures this region as a final state with output data.
   * The output is emitted when the region reaches its final state.
   * @param output - The data to output when this final state is reached
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.asFinalStateWithOutput({ result: 'success', data: processedData })
   * ```
   */
  asFinalStateWithOutput(output: any): this {
    this.regionConfig.type = 'final';
    this.regionConfig.output = output;
    return this;
  }

  /**
   * Builds and returns the complete region configuration.
   * This method should be called last to generate the final
   * configuration object for use in XState.
   * @returns The complete region configuration object
   * 
   * @example
   * ```typescript
   * const regionConfig = builder
   *   .withInitial('idle')
   *   .withStates(states)
   *   .build();
   * ```
   */
  build(): any {
    return { ...this.regionConfig };
  }
}
