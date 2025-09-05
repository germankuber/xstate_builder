/**
 * Builder for creating parallel regions (states that run simultaneously)
 */
export class GenericParallelRegionsBuilder {
  private regions: Record<string, any> = {};

  static create(): GenericParallelRegionsBuilder {
    return new GenericParallelRegionsBuilder();
  }

  /**
   * Adds a single region with a name and region config (built from RegionBuilder)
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
