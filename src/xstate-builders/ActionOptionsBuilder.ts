
/**
 * Builder for configuring action options such as delay, id, and custom properties in XState actions.
 * Allows fluent addition of options to be used with actions.
 *
 * @example
 * ```typescript
 * const options = GenericActionOptionsBuilder.create()
 *   .withDelay(500)
 *   .withId('action-1')
 *   .withProperty('custom', 'value')
 *   .build();
 * ```
 */
export class GenericActionOptionsBuilder {
  private options: Record<string, any> = {};

  /**
   * Creates a new instance of GenericActionOptionsBuilder.
   * @returns A new GenericActionOptionsBuilder instance
   */
  static create() {
    return new GenericActionOptionsBuilder();
  }

  /**
   * Sets the delay option for the action.
   * @param delay - The delay in milliseconds
   * @returns The builder instance for method chaining
   * @example
   * builder.withDelay(500)
   */
  withDelay(delay: number) {
    this.options.delay = delay;
    return this;
  }

  /**
   * Sets the id option for the action.
   * @param id - The unique identifier for the action
   * @returns The builder instance for method chaining
   * @example
   * builder.withId('action-1')
   */
  withId(id: string) {
    this.options.id = id;
    return this;
  }

  /**
   * Adds a custom property to the action options.
   * @param key - The property key
   * @param value - The property value
   * @returns The builder instance for method chaining
   * @example
   * builder.withProperty('custom', 'value')
   */
  withProperty(key: string, value: any) {
    this.options[key] = value;
    return this;
  }

  /**
   * Builds and returns the complete action options object.
   * @returns The action options object
   * @example
   * const options = builder.withDelay(100).build();
   */
  build() {
    return { ...this.options };
  }
}

/**
 * Alias for GenericActionOptionsBuilder for convenience.
 */
export const ActionOptionsBuilder = GenericActionOptionsBuilder;
