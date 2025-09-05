/**
 * Builder for creating invoke configurations used in XState machines.
 * Invocations allow states to spawn and communicate with external actors
 * such as promises, observables, or other state machines.
 * 
 * @template TState - The type of state identifiers
 * @template TAction - The type of action identifiers
 * @template TContext - The type of the state machine context
 * @template TEvent - The type of events the machine can receive
 * 
 * @example
 * ```typescript
 * const invokeConfig = GenericInvokeBuilder
 *   .create<'loading' | 'success' | 'error', 'setData' | 'setError'>()
 *   .withSource('fetchUserData')
 *   .withInput({ userId: 123 })
 *   .onDone('success', ['setData'])
 *   .onError('error', ['setError'])
 *   .build();
 * ```
 */
export class GenericInvokeBuilder<
  TState extends string | number | symbol,
  TAction extends string | number | symbol,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  TContext = any,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  TEvent = any
> {
  private invokeConfig: any = {};

  /**
   * Creates a new instance of GenericInvokeBuilder with proper typing.
   * @returns A new GenericInvokeBuilder instance
   * 
   * @example
   * ```typescript
   * const builder = GenericInvokeBuilder.create<MyStates, MyActions, MyContext, MyEvent>();
   * ```
   */
  static create<
    TState extends string | number | symbol,
    TAction extends string | number | symbol,
    TContext = any,
    TEvent = any
  >() {
    return new GenericInvokeBuilder<TState, TAction, TContext, TEvent>();
  }

  // Define la fuente del actor (función, promesa, otra máquina, etc.)
  withSource(src: string | (() => Promise<any>)) {
    this.invokeConfig.src = src;
    return this;
  }

  // Define el ID del invoke para XState v5
  withId(id: string) {
    this.invokeConfig.id = id;
    return this;
  }

  // Define qué hacer cuando el actor termina exitosamente
  onDone(target?: TState, actions?: TAction | TAction[]) {
    this.invokeConfig.onDone = {};
    if (target) {
      this.invokeConfig.onDone.target = target;
    }
    if (actions) {
      this.invokeConfig.onDone.actions = Array.isArray(actions) ? actions : [actions];
    }
    return this;
  }

  // Define qué hacer cuando el actor falla
  onError(target?: TState, actions?: TAction | TAction[]) {
    this.invokeConfig.onError = {};
    if (target) {
      this.invokeConfig.onError.target = target;
    }
    if (actions) {
      this.invokeConfig.onError.actions = Array.isArray(actions) ? actions : [actions];
    }
    return this;
  }

  // Para casos más avanzados, permite definir el onDone/onError completo
  withOnDone(onDoneConfig: any) {
    this.invokeConfig.onDone = onDoneConfig;
    return this;
  }

  withOnError(onErrorConfig: any) {
    this.invokeConfig.onError = onErrorConfig;
    return this;
  }

  build() {
    return this.invokeConfig;
  }
}
