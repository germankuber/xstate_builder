import { StateValue } from 'xstate';

/**
 * Builder for creating individual parallel regions with proper typing
 */
export class GenericParallelRegionBuilder {
  private regionConfig: any = {};

  static create(): GenericParallelRegionBuilder {
    return new GenericParallelRegionBuilder();
  }

  /**
   * Sets the initial state for this region
   */
  withInitial(initial: string): this {
    this.regionConfig.initial = initial;
    return this;
  }

  /**
   * Sets the states for this region using a states builder
   */
  withStates(states: any): this {
    this.regionConfig.states = states;
    return this;
  }

  /**
   * Sets the state type for this region
   */
  withType(type: 'atomic' | 'compound' | 'parallel' | 'final' | 'history'): this {
    this.regionConfig.type = type;
    return this;
  }

  /**
   * Adds entry actions to the region
   */
  withEntry(...actions: string[]): this {
    if (!this.regionConfig.entry) {
      this.regionConfig.entry = [];
    }
    this.regionConfig.entry.push(...actions);
    return this;
  }

  /**
   * Adds exit actions to the region
   */
  withExit(...actions: string[]): this {
    if (!this.regionConfig.exit) {
      this.regionConfig.exit = [];
    }
    this.regionConfig.exit.push(...actions);
    return this;
  }

  /**
   * Adds tags to the region
   */
  withTags(...tags: string[]): this {
    if (!this.regionConfig.tags) {
      this.regionConfig.tags = [];
    }
    this.regionConfig.tags.push(...tags);
    return this;
  }

  /**
   * Adds a single tag to the region
   */
  withTag(tag: string): this {
    if (!this.regionConfig.tags) {
      this.regionConfig.tags = [];
    }
    this.regionConfig.tags.push(tag);
    return this;
  }

  /**
   * Sets meta data for the region
   */
  withMeta(meta: Record<string, any>): this {
    this.regionConfig.meta = { ...this.regionConfig.meta, ...meta };
    return this;
  }

  /**
   * Sets description for the region
   */
  withDescription(description: string): this {
    this.regionConfig.description = description;
    return this;
  }

  /**
   * Adds a transition to the region
   */
  withTransition(event: string, target: string, actions?: string[]): this {
    if (!this.regionConfig.on) {
      this.regionConfig.on = {};
    }
    this.regionConfig.on[event] = {
      target,
      ...(actions && actions.length > 0 && { actions })
    };
    return this;
  }

  /**
   * Sets this region as a final state
   */
  asFinalState(): this {
    this.regionConfig.type = 'final';
    return this;
  }

  /**
   * Sets this region as a final state with output
   */
  asFinalStateWithOutput(output: any): this {
    this.regionConfig.type = 'final';
    this.regionConfig.output = output;
    return this;
  }

  /**
   * Builds and returns the region configuration
   */
  build(): any {
    return { ...this.regionConfig };
  }
}
