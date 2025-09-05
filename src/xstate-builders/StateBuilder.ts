/**
 * Generic builder for defining individual state configurations in XState machines.
 * Provides a fluent API for creating states with various features like tags, metadata,
 * transitions, delayed transitions, parallel regions, and more.
 * 
 * @template TAction - The type of action names used in this state
 * 
 * @example
 * ```typescript
 * const state = GenericStateBuilder.create()
 *   .withTag('loading')
 *   .withEntry('startLoader')
 *   .withExit('stopLoader')
 *   .withTransition('SUCCESS', 'success', ['setData'])
 *   .build();
 * ```
 */
export class GenericStateBuilder<TAction extends string | number | symbol> {
  private stateConfig: any = {};

  /**
   * Creates a new instance of GenericStateBuilder.
   * @returns A new GenericStateBuilder instance
   */
  static create<TAction extends string | number | symbol>() {
    return new GenericStateBuilder<TAction>();
  }

  /**
   * Adds entry actions that will be executed when entering this state.
   * @param actions - The action names to execute on state entry
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withEntry('startLoader', 'logStateEntry')
   * ```
   */
  withEntry(...actions: TAction[]) {
    this.stateConfig.entry = actions;
    return this;
  }

  /**
   * Adds exit actions that will be executed when leaving this state.
   * @param actions - The action names to execute on state exit
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withExit('stopLoader', 'logStateExit')
   * ```
   */
  withExit(...actions: TAction[]) {
    this.stateConfig.exit = actions;
    return this;
  }

  /**
   * Adds a single tag to this state for identification and querying purposes.
   * Tags are useful for categorizing states and checking state types.
   * @param tag - The tag to add to this state
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withTag('loading')
   * ```
   */
  withTag(tag: string) {
    if (!this.stateConfig.tags) {
      this.stateConfig.tags = [];
    }
    this.stateConfig.tags.push(tag);
    return this;
  }

  /**
   * Adds multiple tags to this state for identification and querying purposes.
   * @param tags - The tags to add to this state
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withTags('loading', 'visible', 'async')
   * ```
   */
  withTags(...tags: string[]) {
    this.stateConfig.tags = [...(this.stateConfig.tags || []), ...tags];
    return this;
  }

  /**
   * Adds metadata to this state. Metadata can be used for UI rendering, debugging,
   * or any custom purposes. Accepts either a builder or a plain object.
   * @param metaBuilder - A meta builder instance or plain object with metadata
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withMeta({ component: 'LoadingSpinner', color: 'blue' })
   * ```
   */
  withMeta(metaBuilder: any) {
    // If it's a builder, get its configuration
    const metaConfig = metaBuilder && typeof metaBuilder.build === 'function' 
      ? metaBuilder.build() 
      : metaBuilder;
    this.stateConfig.meta = { ...this.stateConfig.meta, ...metaConfig };
    return this;
  }

  /**
   * Adds a human-readable description to this state for documentation purposes.
   * @param description - The description text for this state
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withDescription('Loading user data from the API')
   * ```
   */
  withDescription(description: string) {
    this.stateConfig.description = description;
    return this;
  }

  /**
   * Adds output data to this state, typically used with final states.
   * The output will be available when the state machine reaches this state.
   * @param outputBuilder - An output builder instance or plain object with output data
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withOutput({ result: 'success', data: processedData })
   * ```
   */
  withOutput(outputBuilder: any) {
    // If it's a builder, get its configuration
    const outputConfig = outputBuilder && typeof outputBuilder.build === 'function'
      ? outputBuilder.build()
      : outputBuilder;
    this.stateConfig.output = outputConfig;
    return this;
  }

  /**
   * Marks this state as a final state. Final states indicate the completion
   * of a state machine or compound state.
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.asFinalState()
   * ```
   */
  asFinalState() {
    this.stateConfig.type = 'final';
    return this;
  }

  /**
   * Marks this state as a final state with output data. The output will be
   * available when the state machine reaches this final state.
   * @param outputBuilder - An output builder instance or plain object with output data
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.asFinalStateWithOutput({ result: 'completed', timestamp: Date.now() })
   * ```
   */
  asFinalStateWithOutput(outputBuilder: any) {
    // If it's a builder, get its configuration
    const outputConfig = outputBuilder && typeof outputBuilder.build === 'function'
      ? outputBuilder.build()
      : outputBuilder;
    this.stateConfig.type = 'final';
    this.stateConfig.output = outputConfig;
    return this;
  }

  /**
   * Marks this state as a parallel state. Parallel states execute multiple
   * regions simultaneously, each with their own state machines.
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.asParallelState()
   * ```
   */
  asParallelState() {
    this.stateConfig.type = 'parallel';
    return this;
  }

  /**
   * Adds parallel regions to this state. Regions are independent state machines
   * that run simultaneously within the parallel state.
   * @param regionsBuilder - A parallel regions builder instance or regions configuration
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * const regions = GenericParallelRegionsBuilder.create()
   *   .withRegion('data', dataRegion)
   *   .withRegion('ui', uiRegion)
   *   .build();
   * builder.withRegions(regions)
   * ```
   */
  withRegions(regionsBuilder: any) {
    // If it's a builder, get its configuration
    const regionsConfig = regionsBuilder && typeof regionsBuilder.build === 'function'
      ? regionsBuilder.build()
      : regionsBuilder;
    this.stateConfig.states = regionsConfig;
    return this;
  }

  /**
   * Marks this state as parallel and adds regions in a single call.
   * This is a convenience method combining asParallelState() and withRegions().
   * @param regionsBuilder - A parallel regions builder instance or regions configuration
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.asParallelStateWithRegions(parallelRegions)
   * ```
   */
  asParallelStateWithRegions(regionsBuilder: any) {
    this.asParallelState();
    this.withRegions(regionsBuilder);
    return this;
  }

  // 🎯 onDone Support for Parallel States
  withOnDone(target: string, actions?: string[]) {
    this.stateConfig.onDone = { target, ...(actions && { actions }) };
    return this;
  }

  withOnDoneTransition(transition: { target: string; actions?: string[]; guard?: string }) {
    this.stateConfig.onDone = transition;
    return this;
  }

  // 🏗️ Type Support
  withType(type: 'atomic' | 'compound' | 'parallel' | 'final' | 'history') {
    this.stateConfig.type = type;
    return this;
  }

  withTransitions(transitions: any) {
    this.stateConfig.on = transitions;
    return this;
  }

  // 🎯 Single Transition Support
  withTransition(event: string, target: string, actions?: string[], guard?: string) {
    if (!this.stateConfig.on) {
      this.stateConfig.on = {};
    }
    const transition: any = { target };
    if (actions && actions.length > 0) {
      transition.actions = actions;
    }
    if (guard) {
      transition.guard = guard;
    }
    this.stateConfig.on[event] = transition;
    return this;
  }

  withInvoke(invokeConfig: any) {
    this.stateConfig.invoke = invokeConfig;
    return this;
  }

  // ⏰ After/Delayed transitions support
  // Solo acepta DelayedTransitionsBuilder, no objetos anónimos
  withAfter(delayedTransitionsBuilder: any) {
    if (delayedTransitionsBuilder && typeof delayedTransitionsBuilder === 'object') {
      // Si es un builder, obtenemos su configuración
      this.stateConfig.after = delayedTransitionsBuilder.config || delayedTransitionsBuilder;
    }
    return this;
  }

  // ⚡ Always transitions support
  withAlways(target: string, guard?: string) {
    if (!this.stateConfig.always) {
      this.stateConfig.always = [];
    }
    const alwaysConfig: any = { target };
    if (guard !== undefined) {
      alwaysConfig.guard = guard;
    }
    this.stateConfig.always.push(alwaysConfig);
    return this;
  }

  build() {
    return this.stateConfig;
  }
}
