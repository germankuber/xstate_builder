
/**
 * Builder for configuring metadata for XState states.
 * Allows fluent addition of custom metadata properties for states.
 *
 * @example
 * ```typescript
 * const meta = GenericMetaBuilder.create()
 *   .withComponent('MyComponent')
 *   .withTimeout(5000)
 *   .withLevel('info')
 *   .withProperty('custom', 'value')
 *   .build();
 * ```
 */
export class GenericMetaBuilder {
  private metaConfig: Record<string, any> = {};

  /**
   * Creates a new instance of GenericMetaBuilder.
   * @returns A new GenericMetaBuilder instance
   */
  static create() {
    return new GenericMetaBuilder();
  }

  /**
   * Sets the component property in the metadata.
   * @param component - The component name or identifier
   * @returns The builder instance for method chaining
   * @example
   * builder.withComponent('MyComponent')
   */
  withComponent(component: string) {
    this.metaConfig.component = component;
    return this;
  }

  /**
   * Sets the timeout property in the metadata.
   * @param timeout - The timeout value in milliseconds
   * @returns The builder instance for method chaining
   * @example
   * builder.withTimeout(5000)
   */
  withTimeout(timeout: number) {
    this.metaConfig.timeout = timeout;
    return this;
  }

  /**
   * Sets the level property in the metadata.
   * @param level - The level string (e.g., 'info', 'warning')
   * @returns The builder instance for method chaining
   * @example
   * builder.withLevel('info')
   */
  withLevel(level: string) {
    this.metaConfig.level = level;
    return this;
  }

  /**
   * Adds a custom property to the metadata.
   * @param key - The property key
   * @param value - The property value
   * @returns The builder instance for method chaining
   * @example
   * builder.withProperty('custom', 'value')
   */
  withProperty(key: string, value: any) {
    this.metaConfig[key] = value;
    return this;
  }

  /**
   * Sets the complexity property in the metadata.
   * @param complexity - The complexity string
   * @returns The builder instance for method chaining
   * @example
   * builder.withComplexity('high')
   */
  withComplexity(complexity: string) {
    this.metaConfig.complexity = complexity;
    return this;
  }

  /**
   * Sets the view property in the metadata.
   * @param view - The view string or identifier
   * @returns The builder instance for method chaining
   * @example
   * builder.withView('main')
   */
  withView(view: string) {
    this.metaConfig.view = view;
    return this;
  }

  /**
   * Sets the priority property in the metadata.
   * @param priority - The priority string
   * @returns The builder instance for method chaining
   * @example
   * builder.withPriority('high')
   */
  withPriority(priority: string) {
    this.metaConfig.priority = priority;
    return this;
  }


  /**
   * Sets the type property in the metadata.
   * @param type - The type string or identifier
   * @returns The builder instance for method chaining
   * @example
   * builder.withType('customType')
   */
  withType(type: string) {
    this.metaConfig.type = type;
    return this;
  }

  /**
   * Builds and returns the metadata object.
   * @returns The constructed metadata object
   * @example
   * const meta = builder.build();
   */
  build() {
    return { ...this.metaConfig };
  }
}
