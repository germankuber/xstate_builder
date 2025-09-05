
/**
 * Builder for configuring XState events.
 * Allows fluent creation and customization of event objects for state machines.
 *
 * @example
 * ```typescript
 * const event = GenericEventBuilder.create()
 *   .withType('MY_EVENT')
 *   .withProperty('payload', 123)
 *   .build();
 * ```
 */
export class GenericEventBuilder {
  private eventConfig: Record<string, any> = {};

  /**
   * Creates a new instance of GenericEventBuilder.
   * @returns A new GenericEventBuilder instance
   */
  static create() {
    return new GenericEventBuilder();
  }

  /**
   * Sets the type property of the event.
   * @param type - The event type string
   * @returns The builder instance for method chaining
   * @example
   * builder.withType('MY_EVENT')
   */
  withType(type: string) {
    this.eventConfig.type = type;
    return this;
  }

  /**
   * Adds a custom property to the event.
   * @param key - The property key
   * @param value - The property value
   * @returns The builder instance for method chaining
   * @example
   * builder.withProperty('payload', 123)
   */
  withProperty(key: string, value: any) {
    this.eventConfig[key] = value;
    return this;
  }

  /**
   * Sets the event type to 'CHILD_READY'.
   * @returns The builder instance for method chaining
   * @example
   * builder.childReady()
   */
  childReady() {
    this.eventConfig.type = 'CHILD_READY';
    return this;
  }

  /**
   * Sets the event type to 'INTERNAL_UPDATE'.
   * @returns The builder instance for method chaining
   * @example
   * builder.internalUpdate()
   */
  internalUpdate() {
    this.eventConfig.type = 'INTERNAL_UPDATE';
    return this;
  }

  /**
   * Sets the event type to 'STOP_WORK'.
   * @returns The builder instance for method chaining
   * @example
   * builder.stopWork()
   */
  stopWork() {
    this.eventConfig.type = 'STOP_WORK';
    return this;
  }

  /**
   * Sets the event type to 'hasData'.
   * @returns The builder instance for method chaining
   * @example
   * builder.hasData()
   */
  hasData() {
    this.eventConfig.type = 'hasData';
    return this;
  }

  /**
   * Sets the event type to 'validateData'.
   * @returns The builder instance for method chaining
   * @example
   * builder.validateData()
   */
  validateData() {
    this.eventConfig.type = 'validateData';
    return this;
  }

  /**
   * Sets the event type to 'processData'.
   * @returns The builder instance for method chaining
   * @example
   * builder.processData()
   */
  processData() {
    this.eventConfig.type = 'processData';
    return this;
  }

  /**
   * Builds and returns the event object.
   * @returns The constructed event object
   * @example
   * const event = builder.build();
   */
  build() {
    return { ...this.eventConfig };
  }
}
