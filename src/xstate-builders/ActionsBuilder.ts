/**
 * Generic builder for defining collections of actions used in XState machines.
 * Provides methods to create various types of actions including assign actions,
 * spawn actions, send actions, and more.
 * 
 * @template TAction - The type of action names
 * @template TContext - The context type of the state machine
 * @template TEvent - The event type of the state machine
 * 
 * @example
 * ```typescript
 * const actions = GenericActionsBuilder.create()
 *   .withAction('logMessage', () => console.log('Action executed'))
 *   .withAssignAction('setLoading', { isLoading: true })
 *   .build();
 * ```
 */
export class GenericActionsBuilder<
  TAction extends string | number | symbol,
  TContext = any,
  TEvent = any
> {
  private actions: Record<TAction, any> = {} as Record<TAction, any>;

  /**
   * Creates a new instance of GenericActionsBuilder.
   * @returns A new GenericActionsBuilder instance
   */
  static create<
    TAction extends string | number | symbol,
    TContext = any,
    TEvent = any
  >() {
    return new GenericActionsBuilder<TAction, TContext, TEvent>();
  }

  /**
   * Adds a pure action that performs side effects without modifying context.
   * These actions are executed when entering states, exiting states, or during transitions.
   * @param actionName - The name/key for this action
   * @param actionImplementation - The function to execute for this action
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withAction('logMessage', () => console.log('State changed'))
   * ```
   */
  withAction(
    actionName: TAction, 
    actionImplementation: (params: { context: TContext }, event: TEvent, state?: any) => void
  ) {
    this.actions[actionName] = actionImplementation;
    return this;
  }

  /**
   * Adds an assign action that modifies the state machine's context.
   * Assign actions are the standard way to update context in XState machines.
   * @param actionName - The name/key for this action
   * @param assignFunction - The assign function or object to update context
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withAssignAction('setUser', { user: userObject })
   * builder.withAssignAction('incrementCounter', ({ context }) => ({ count: context.count + 1 }))
   * ```
   */
  withAssignAction(
    actionName: TAction,
    assignFunction: any // assign() handles internal typing
  ) {
    this.actions[actionName] = assignFunction;
    return this;
  }

  // 🏃‍♂️ spawnChild Action Support
  withSpawnChildAction(
    actionName: TAction,
    actor: string | any,
    optionsBuilder?: any
  ) {
    // Si es un builder, obtenemos su configuración
    const options = optionsBuilder && typeof optionsBuilder.build === 'function'
      ? optionsBuilder.build()
      : optionsBuilder;
    
    this.actions[actionName] = () => {
      return {
        type: 'xstate.spawnChild',
        params: {
          src: actor,
          ...options
        }
      };
    };
    return this;
  }

  // ⬆️ sendParent Action Support
  withSendParentAction(
    actionName: TAction,
    eventBuilder: any
  ) {
    // Si es un builder, obtenemos su configuración
    const event = eventBuilder && typeof eventBuilder.build === 'function'
      ? eventBuilder.build()
      : eventBuilder;
      
    this.actions[actionName] = () => {
      return {
        type: 'xstate.sendParent',
        event
      };
    };
    return this;
  }

  // 🚦 Cancel Action Support
  withCancelAction(
    actionName: TAction,
    id: string
  ) {
    this.actions[actionName] = () => {
      return {
        type: 'xstate.cancel',
        id
      };
    };
    return this;
  }

  // 🔧 enqueueActions Support
  withEnqueueActionsAction(
    actionName: TAction,
    enqueueCallback: (helpers: any) => void
  ) {
    this.actions[actionName] = (context: TContext, event: TEvent) => {
      return {
        type: 'xstate.enqueueActions',
        callback: enqueueCallback
      };
    };
    return this;
  }

  // 📤 raise Action Support
  withRaiseAction(
    actionName: TAction,
    eventBuilder: any,
    optionsBuilder?: any
  ) {
    // Si es un builder, obtenemos su configuración
    const eventToRaise = eventBuilder && typeof eventBuilder.build === 'function'
      ? eventBuilder.build()
      : eventBuilder;
    const options = optionsBuilder && typeof optionsBuilder.build === 'function'
      ? optionsBuilder.build()
      : optionsBuilder;
      
    this.actions[actionName] = () => {
      return {
        type: 'xstate.raise',
        event: eventToRaise,
        ...options
      };
    };
    return this;
  }

  // 📨 sendTo Action Support
  withSendToAction(
    actionName: TAction,
    target: string | any,
    eventBuilder: any,
    optionsBuilder?: any
  ) {
    // Si es un builder, obtenemos su configuración
    const event = eventBuilder && typeof eventBuilder.build === 'function'
      ? eventBuilder.build()
      : eventBuilder;
    const options = optionsBuilder && typeof optionsBuilder.build === 'function'
      ? optionsBuilder.build()
      : optionsBuilder;
      
    this.actions[actionName] = () => {
      return {
        type: 'xstate.sendTo',
        target,
        event,
        ...options
      };
    };
    return this;
  }

  build() {
    return this.actions;
  }
}
