/**
 * Builder for creating guard collections used in XState machines.
 * Guards are boolean functions that determine whether transitions
 * should be allowed based on context and event data.
 * 
 * @template TGuard - The type of guard identifiers (string | number | symbol)
 * @template TContext - The type of the state machine context
 * @template TEvent - The type of events the machine can receive
 * 
 * @example
 * ```typescript
 * const guards = GenericGuardsBuilder
 *   .create<'canProceed' | 'hasPermission'>()
 *   .withGuard('canProceed', ({ context }) => context.isValid)
 *   .withGuard('hasPermission', ({ context }) => context.user?.role === 'admin')
 *   .build();
 * ```
 */
export class GenericGuardsBuilder<
  TGuard extends string | number | symbol,
  TContext = any,
  TEvent = any
> {
  private guards: Record<TGuard, any> = {} as Record<TGuard, any>;

  /**
   * Creates a new instance of GenericGuardsBuilder with proper typing.
   * @returns A new GenericGuardsBuilder instance
   * 
   * @example
   * ```typescript
   * const builder = GenericGuardsBuilder.create<'isValid' | 'hasData', MyContext, MyEvent>();
   * ```
   */
  static create<
    TGuard extends string | number | symbol,
    TContext = any,
    TEvent = any
  >() {
    return new GenericGuardsBuilder<TGuard, TContext, TEvent>();
  }

  /**
   * Adds a guard function to the collection. Guards are boolean functions
   * that evaluate whether a transition should be allowed.
   * @param guardName - The unique identifier for this guard
   * @param guardImplementation - Function that returns true/false based on context and event
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withGuard('canSubmit', ({ context }, event) => {
   *   return context.formData.isValid && event.type === 'SUBMIT';
   * })
   * ```
   */
  withGuard(
    guardName: TGuard, 
    guardImplementation: (params: { context: TContext }, event: TEvent) => boolean
  ) {
    this.guards[guardName] = guardImplementation;
    return this;
  }

  /**
   * Builds and returns the complete guards collection.
   * This collection can be used in XState machine configurations.
   * @returns Object containing all defined guard functions
   * 
   * @example
   * ```typescript
   * const guards = builder
   *   .withGuard('isValid', ({ context }) => context.isValid)
   *   .build();
   * ```
   */
  build() {
    return this.guards;
  }
}
