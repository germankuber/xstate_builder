
/**
 * Builder for creating generic input/configuration objects for XState actors or invocations.
 * Allows fluent addition of properties and tasks to the input object.
 *
 * @example
 * ```typescript
 * const input = GenericInputBuilder.create()
 *   .withTask('fetchData')
 *   .withProperty('userId', 123)
 *   .withProperties({ token: 'abc', retry: true })
 *   .build();
 * ```
 */
export class GenericInputBuilder {
  private input: Record<string, any> = {};

  /**
   * Creates a new instance of GenericInputBuilder.
   * @returns A new GenericInputBuilder instance
   */
  static create() {
    return new GenericInputBuilder();
  }

  /**
   * Sets the `task` property in the input object.
   * @param task - The task name or identifier
   * @returns The builder instance for method chaining
   * @example
   * builder.withTask('fetchData')
   */
  withTask(task: string) {
    this.input.task = task;
    return this;
  }

  /**
   * Adds a single property to the input object.
   * @param key - The property key
   * @param value - The property value
   * @returns The builder instance for method chaining
   * @example
   * builder.withProperty('userId', 123)
   */
  withProperty(key: string, value: any) {
    this.input[key] = value;
    return this;
  }

  /**
   * Adds multiple properties to the input object at once.
   * @param properties - An object containing key-value pairs to add
   * @returns The builder instance for method chaining
   * @example
   * builder.withProperties({ token: 'abc', retry: true })
   */
  withProperties(properties: Record<string, any>) {
    Object.assign(this.input, properties);
    return this;
  }

  /**
   * Builds and returns the complete input object.
   * @returns The input object
   * @example
   * const input = builder.withTask('fetch').build();
   */
  build() {
    return { ...this.input };
  }
}

/**
 * Alias for GenericInputBuilder for convenience.
 */
export const InputBuilder = GenericInputBuilder;
