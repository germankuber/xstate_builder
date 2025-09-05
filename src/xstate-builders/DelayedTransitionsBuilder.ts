
/**
 * Builder for configuring delayed (after) transitions in XState.
 * Allows fluent creation of delayed transitions with optional actions and guards.
 *
 * @template TAction - The type of actions used in transitions
 * @example
 * ```typescript
 * const after = GenericDelayedTransitionsBuilder.create()
 *   .after(1000, 'nextState')
 *   .afterWithActions(2000, ['log'], 'otherState')
 *   .build();
 * ```
 */
export class GenericDelayedTransitionsBuilder<TAction extends string | number | symbol> {
  private afterConfig: Record<string | number, any> = {};

  /**
   * Creates a new instance of GenericDelayedTransitionsBuilder.
   * @returns A new GenericDelayedTransitionsBuilder instance
   */
  static create<TAction extends string | number | symbol>() {
    return new GenericDelayedTransitionsBuilder<TAction>();
  }

  /**
   * Adds a basic delayed transition.
   * @param delay - The delay (in ms or as a string key)
   * @param target - The target state
   * @returns The builder instance for method chaining
   * @example
   * builder.after(1000, 'nextState')
   */
  after(delay: number | string, target: string) {
    this.afterConfig[delay] = { target };
    return this;
  }

  /**
   * Adds a delayed transition with actions.
   * @param delay - The delay (in ms or as a string key)
   * @param actions - The actions to execute after the delay
   * @param target - Optional target state
   * @returns The builder instance for method chaining
   * @example
   * builder.afterWithActions(2000, ['log'], 'otherState')
   */
  afterWithActions(delay: number | string, actions: TAction[], target?: string) {
    const config: any = { actions };
    if (target) {
      config.target = target;
    }
    this.afterConfig[delay] = config;
    return this;
  }

  /**
   * Adds a delayed transition with a guard.
   * @param delay - The delay (in ms or as a string key)
   * @param guard - The guard condition name
   * @param target - The target state
   * @returns The builder instance for method chaining
   * @example
   * builder.afterWithGuard(3000, 'isAllowed', 'finalState')
   */
  afterWithGuard(delay: number | string, guard: string, target: string) {
    this.afterConfig[delay] = { 
      target,
      guard 
    };
    return this;
  }

  /**
   * Adds a delayed transition with actions and a guard.
   * @param delay - The delay (in ms or as a string key)
   * @param actions - The actions to execute after the delay
   * @param guard - The guard condition name
   * @param target - Optional target state
   * @returns The builder instance for method chaining
   * @example
   * builder.afterWithActionsAndGuard(4000, ['log'], 'isAllowed', 'finalState')
   */
  afterWithActionsAndGuard(
    delay: number | string, 
    actions: TAction[], 
    guard: string, 
    target?: string
  ) {
    const config: any = { actions, guard };
    if (target) {
      config.target = target;
    }
    this.afterConfig[delay] = config;
    return this;
  }

  /**
   * Builds and returns the delayed transitions configuration object.
   * @returns The constructed after/delayed transitions object
   * @example
   * const after = builder.build();
   */
  build() {
    return this.afterConfig;
  }
}

/**
 * Alias for GenericDelayedTransitionsBuilder for convenience.
 */
export const DelayedTransitionsBuilder = GenericDelayedTransitionsBuilder;
