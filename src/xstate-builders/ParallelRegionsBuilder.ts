/**
 * Builder for creating parallel regions configuration used in parallel states.
 * Parallel regions allow multiple state machines to run simultaneously within
 * a single parallel state, each managing their own independent state.
 * 
 * @example
 * ```typescript
 * const regions = GenericParallelRegionsBuilder.create()
 *   .withRegion('dataLoading', dataRegion)
 *   .withRegion('userValidation', validationRegion)
 *   .withRegion('uiState', uiRegion)
 *   .build();
 * ```
 */
export class GenericParallelRegionsBuilder {
  private regions: Record<string, any> = {};

  /**
   * Creates a new instance of GenericParallelRegionsBuilder.
   * @returns A new GenericParallelRegionsBuilder instance
   */
  static create(): GenericParallelRegionsBuilder {
    return new GenericParallelRegionsBuilder();
  }

  /**
   * Adds a single parallel region with the specified name and configuration.
   * The region configuration should be built using GenericParallelRegionBuilder.
   * @param name - The unique name for this region within the parallel state
   * @param regionConfig - The region configuration (built from GenericParallelRegionBuilder)
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * const dataRegion = GenericParallelRegionBuilder.create()
   *   .withInitial('loading')
   *   .withStates(dataStates)
   *   .build();
   * 
   * builder.withRegion('dataProcessing', dataRegion)
   * ```
   */
  withRegion(name: string, regionConfig: any): this {
    this.regions[name] = regionConfig;
    return this;
  }

  /**
   * Adds multiple regions using built region configs
   */
  withRegions(regions: Record<string, any>): this {
    Object.entries(regions).forEach(([name, regionConfig]) => {
      this.regions[name] = regionConfig;
    });
    return this;
  }

  /**
   * Builds and returns the parallel regions configuration
   */
  build(): Record<string, any> {
    return { ...this.regions };
  }
}
