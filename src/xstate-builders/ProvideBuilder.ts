/**
 * Builder for providing implementations of actions, guards, delays, and actors to XState machines.
 * This is used with the `.provide()` pattern in XState v5+ for dependency injection.
 *
 * @template TState - State identifiers
 * @template TAction - Action identifiers
 * @template TGuard - Guard identifiers
 * @template TDelay - Delay identifiers
 * @template TContext - Context type
 * @template TEvent - Event type
 *
 * @example
 * ```typescript
 * const provideConfig = GenericProvideBuilder.create()
 *   .withActions(actions)
 *   .withGuards(guards)
 *   .withDelays(delays)
 *   .withActors(actorsBuilder)
 *   .build();
 * ```
 */
export class GenericProvideBuilder<
  TState extends string | number | symbol,
  TAction extends string | number | symbol,
  TGuard extends string | number | symbol,
  TDelay extends string | number | symbol,
  TContext = any,
  TEvent = any
> {
  private implementations: any = {};

  /**
   * Creates a new instance of GenericProvideBuilder.
   * @returns A new GenericProvideBuilder instance
   */
  static create<
    TState extends string | number | symbol,
    TAction extends string | number | symbol,
    TGuard extends string | number | symbol,
    TDelay extends string | number | symbol,
    TContext = any,
    TEvent = any
  >() {
    return new GenericProvideBuilder<TState, TAction, TGuard, TDelay, TContext, TEvent>();
  }

  /**
   * Provides action implementations to the machine.
   * @param actionsConfig - Object mapping action names to implementations
   * @returns The builder instance for method chaining
   * @example
   * builder.withActions({ log: () => console.log('log') })
   */
  withActions(actionsConfig: Record<string, any>) {
    this.implementations.actions = actionsConfig;
    return this;
  }

  /**
   * Provides guard implementations to the machine.
   * @param guardsConfig - Object mapping guard names to implementations
   * @returns The builder instance for method chaining
   * @example
   * builder.withGuards({ isValid: ({ context }) => context.valid })
   */
  withGuards(guardsConfig: Record<string, any>) {
    this.implementations.guards = guardsConfig;
    return this;
  }

  /**
   * Provides delay implementations to the machine.
   * @param delaysConfig - Object mapping delay names to implementations
   * @returns The builder instance for method chaining
   * @example
   * builder.withDelays({ short: 1000, long: ctx => ctx.timeout })
   */
  withDelays(delaysConfig: Record<string, any>) {
    this.implementations.delays = delaysConfig;
    return this;
  }

  /**
   * Provides actor implementations to the machine.
   * Accepts either a builder or a plain object.
   * @param actorsBuilder - Builder or object with actor implementations
   * @returns The builder instance for method chaining
   * @example
   * builder.withActors(actorsBuilder)
   */
  withActors(actorsBuilder: any) {
    const actorsConfig = actorsBuilder && typeof actorsBuilder.build === 'function'
      ? actorsBuilder.build()
      : actorsBuilder;
    this.implementations.actors = actorsConfig;
    // Also add as services for XState v5 compatibility
    this.implementations.services = actorsConfig;
    return this;
  }

  /**
   * Builds and returns the complete provide configuration.
   * @returns The provide configuration object
   * @example
   * const config = builder.withActions(actions).build();
   */
  build() {
    return this.implementations;
  }
}
