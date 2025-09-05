
/**
 * Builder for configuring spawnChild options in XState machines.
 * Allows fluent addition of id, input, systemId, syncSnapshot, and custom properties.
 *
 * @example
 * ```typescript
 * const spawnOptions = GenericSpawnOptionsBuilder.create()
 *   .withId('childActor')
 *   .withInput({ userId: 123 })
 *   .withSystemId('system-1')
 *   .withSyncSnapshot(true)
 *   .withProperty('custom', 'value')
 *   .build();
 * ```
 */
export class GenericSpawnOptionsBuilder {
  private spawnConfig: Record<string, any> = {};

  /**
   * Creates a new instance of GenericSpawnOptionsBuilder.
   * @returns A new GenericSpawnOptionsBuilder instance
   */
  static create() {
    return new GenericSpawnOptionsBuilder();
  }

  /**
   * Sets the id for the spawned actor.
   * @param id - The unique identifier for the actor
   * @returns The builder instance for method chaining
   * @example
   * builder.withId('childActor')
   */
  withId(id: string) {
    this.spawnConfig.id = id;
    return this;
  }

  /**
   * Sets the input for the spawned actor.
   * @param input - The input object or value
   * @returns The builder instance for method chaining
   * @example
   * builder.withInput({ userId: 123 })
   */
  withInput(input: any) {
    this.spawnConfig.input = input;
    return this;
  }

  /**
   * Sets the systemId for the spawned actor.
   * @param systemId - The system identifier
   * @returns The builder instance for method chaining
   * @example
   * builder.withSystemId('system-1')
   */
  withSystemId(systemId: string) {
    this.spawnConfig.systemId = systemId;
    return this;
  }

  /**
   * Sets whether to sync snapshot for the spawned actor.
   * @param syncSnapshot - Boolean to enable/disable syncSnapshot
   * @returns The builder instance for method chaining
   * @example
   * builder.withSyncSnapshot(true)
   */
  withSyncSnapshot(syncSnapshot: boolean) {
    this.spawnConfig.syncSnapshot = syncSnapshot;
    return this;
  }

  /**
   * Adds a custom property to the spawn options.
   * @param key - The property key
   * @param value - The property value
   * @returns The builder instance for method chaining
   * @example
   * builder.withProperty('custom', 'value')
   */
  withProperty(key: string, value: any) {
    this.spawnConfig[key] = value;
    return this;
  }

  /**
   * Builds and returns the complete spawn options object.
   * @returns The spawn options object
   * @example
   * const options = builder.withId('child').build();
   */
  build() {
    return { ...this.spawnConfig };
  }
}
