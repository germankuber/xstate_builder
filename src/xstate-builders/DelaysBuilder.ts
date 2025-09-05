/**
 * Builder for creating delay configurations used in XState machines.
 * Delays define time-based behavior such as timeouts and intervals
 * that can trigger transitions after specified durations.
 * 
 * @template TDelay - The type of delay identifiers (string | number | symbol)
 * @template TContext - The type of the state machine context
 * @template TEvent - The type of events the machine can receive
 * 
 * @example
 * ```typescript
 * const delays = GenericDelaysBuilder
 *   .create<'shortTimeout' | 'longTimeout'>()
 *   .withDelay('shortTimeout', 1000)
 *   .withDynamicDelay('longTimeout', (context) => context.user.isVip ? 5000 : 10000)
 *   .build();
 * ```
 */
export class GenericDelaysBuilder<
  TDelay extends string | number | symbol,
  TContext = any,
  TEvent = any
> {
  private delaysConfig: Record<string, any> = {};

  /**
   * Creates a new instance of GenericDelaysBuilder with proper typing.
   * @returns A new GenericDelaysBuilder instance
   * 
   * @example
   * ```typescript
   * const builder = GenericDelaysBuilder.create<'timeout' | 'retry', MyContext, MyEvent>();
   * ```
   */
  static create<
    TDelay extends string | number | symbol,
    TContext = any,
    TEvent = any
  >() {
    return new GenericDelaysBuilder<TDelay, TContext, TEvent>();
  }

  /**
   * Adds a fixed delay with a constant duration in milliseconds.
   * @param delayName - The unique identifier for this delay
   * @param milliseconds - The duration of the delay in milliseconds
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withDelay('shortTimeout', 2000) // 2 seconds
   * ```
   */
  withDelay(delayName: TDelay, milliseconds: number) {
    this.delaysConfig[delayName as string] = milliseconds;
    return this;
  }

  /**
   * Adds a dynamic delay with a function that calculates the duration
   * based on context, event, and state information.
   * @param delayName - The unique identifier for this delay
   * @param delayFunction - Function that returns the delay duration in milliseconds
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withDynamicDelay('adaptiveTimeout', (context, event) => {
   *   return context.retryCount * 1000; // Increase delay with each retry
   * })
   * ```
   */
  withDynamicDelay(
    delayName: TDelay, 
    delayFunction: (context: TContext, event: TEvent, state?: any) => number
  ) {
    this.delaysConfig[delayName as string] = delayFunction;
    return this;
  }

  /**
   * Adds a delay reference that points to another delay by name.
   * This allows for reusable delay configurations.
   * @param delayName - The unique identifier for this delay
   * @param reference - The name of another delay to reference
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder
   *   .withDelay('baseTimeout', 5000)
   *   .withDelayReference('apiTimeout', 'baseTimeout')
   * ```
   */
  withDelayReference(delayName: TDelay, reference: string) {
    this.delaysConfig[delayName as string] = reference;
    return this;
  }

  /**
   * Builds and returns the complete delays configuration.
   * This configuration can be used in XState machine options.
   * @returns Object containing all defined delay configurations
   * 
   * @example
   * ```typescript
   * const delays = builder
   *   .withDelay('shortTimeout', 1000)
   *   .withDynamicDelay('retryDelay', ({ context }) => context.retryCount * 500)
   *   .build();
   * ```
   */
  build() {
    return this.delaysConfig;
  }
}
