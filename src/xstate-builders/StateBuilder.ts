// 🎯 Builder genérico para definir un estado individual
export class GenericStateBuilder<TAction extends string | number | symbol> {
  private stateConfig: any = {};

  static create<TAction extends string | number | symbol>() {
    return new GenericStateBuilder<TAction>();
  }

  withEntry(...actions: TAction[]) {
    this.stateConfig.entry = actions;
    return this;
  }

  withExit(...actions: TAction[]) {
    this.stateConfig.exit = actions;
    return this;
  }

  // 🏷️ Tags Support
  withTag(tag: string) {
    if (!this.stateConfig.tags) {
      this.stateConfig.tags = [];
    }
    this.stateConfig.tags.push(tag);
    return this;
  }

  withTags(...tags: string[]) {
    this.stateConfig.tags = [...(this.stateConfig.tags || []), ...tags];
    return this;
  }

  // 📝 Meta & Description Support
  withMeta(metaBuilder: any) {
    // Si es un builder, obtenemos su configuración
    const metaConfig = metaBuilder && typeof metaBuilder.build === 'function' 
      ? metaBuilder.build() 
      : metaBuilder;
    this.stateConfig.meta = { ...this.stateConfig.meta, ...metaConfig };
    return this;
  }

  withDescription(description: string) {
    this.stateConfig.description = description;
    return this;
  }

  // 📤 Output Support for Final States
  withOutput(outputBuilder: any) {
    // Si es un builder, obtenemos su configuración
    const outputConfig = outputBuilder && typeof outputBuilder.build === 'function'
      ? outputBuilder.build()
      : outputBuilder;
    this.stateConfig.output = outputConfig;
    return this;
  }

  asFinalState() {
    this.stateConfig.type = 'final';
    return this;
  }

  asFinalStateWithOutput(outputBuilder: any) {
    // Si es un builder, obtenemos su configuración
    const outputConfig = outputBuilder && typeof outputBuilder.build === 'function'
      ? outputBuilder.build()
      : outputBuilder;
    this.stateConfig.type = 'final';
    this.stateConfig.output = outputConfig;
    return this;
  }

  // 🔄 Parallel State Support
  asParallelState() {
    this.stateConfig.type = 'parallel';
    return this;
  }

  withRegions(regionsBuilder: any) {
    // Si es un builder, obtenemos su configuración
    const regionsConfig = regionsBuilder && typeof regionsBuilder.build === 'function'
      ? regionsBuilder.build()
      : regionsBuilder;
    this.stateConfig.states = regionsConfig;
    return this;
  }

  asParallelStateWithRegions(regionsBuilder: any) {
    this.asParallelState();
    this.withRegions(regionsBuilder);
    return this;
  }

  // 🎯 onDone Support for Parallel States
  withOnDone(target: string, actions?: string[]) {
    this.stateConfig.onDone = { target, ...(actions && { actions }) };
    return this;
  }

  withOnDoneTransition(transition: { target: string; actions?: string[]; guard?: string }) {
    this.stateConfig.onDone = transition;
    return this;
  }

  // 🏗️ Type Support
  withType(type: 'atomic' | 'compound' | 'parallel' | 'final' | 'history') {
    this.stateConfig.type = type;
    return this;
  }

  withTransitions(transitions: any) {
    this.stateConfig.on = transitions;
    return this;
  }

  // 🎯 Single Transition Support
  withTransition(event: string, target: string, actions?: string[], guard?: string) {
    if (!this.stateConfig.on) {
      this.stateConfig.on = {};
    }
    const transition: any = { target };
    if (actions && actions.length > 0) {
      transition.actions = actions;
    }
    if (guard) {
      transition.guard = guard;
    }
    this.stateConfig.on[event] = transition;
    return this;
  }

  withInvoke(invokeConfig: any) {
    this.stateConfig.invoke = invokeConfig;
    return this;
  }

  // ⏰ After/Delayed transitions support
  // Solo acepta DelayedTransitionsBuilder, no objetos anónimos
  withAfter(delayedTransitionsBuilder: any) {
    if (delayedTransitionsBuilder && typeof delayedTransitionsBuilder === 'object') {
      // Si es un builder, obtenemos su configuración
      this.stateConfig.after = delayedTransitionsBuilder.config || delayedTransitionsBuilder;
    }
    return this;
  }

  // ⚡ Always transitions support
  withAlways(target: string, guard?: string) {
    if (!this.stateConfig.always) {
      this.stateConfig.always = [];
    }
    const alwaysConfig: any = { target };
    if (guard !== undefined) {
      alwaysConfig.guard = guard;
    }
    this.stateConfig.always.push(alwaysConfig);
    return this;
  }

  build() {
    return this.stateConfig;
  }
}
