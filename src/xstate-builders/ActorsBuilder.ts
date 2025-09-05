/**
 * Builder for creating actor collections used in XState machines.
 * Actors are external services or functions that can be invoked
 * from states and run concurrently with the state machine.
 * 
 * @example
 * ```typescript
 * const actors = GenericActorsBuilder.create()
 *   .withActor('apiService', fromPromise(async () => await fetchData()))
 *   .withFetchUserData(fromPromise(async ({ input }) => await getUserData(input.userId)))
 *   .build();
 * ```
 */
export class GenericActorsBuilder {
  private actors: Record<string, any> = {};

  /**
   * Creates a new instance of GenericActorsBuilder.
   * @returns A new GenericActorsBuilder instance
   */
  static create() {
    return new GenericActorsBuilder();
  }

  /**
   * Adds a generic actor to the collection. Actors can be promises,
   * observables, machines, or other invokable services.
   * @param name - The unique identifier for this actor
   * @param actor - The actor implementation (promise, observable, machine, etc.)
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withActor('dataService', fromPromise(async () => await loadData()))
   * ```
   */
  withActor(name: string, actor: any) {
    this.actors[name] = actor;
    return this;
  }

  /**
   * Adds a user data fetching actor with a predefined name.
   * This is a convenience method for common user data operations.
   * @param actor - The actor implementation for fetching user data
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withFetchUserData(fromPromise(async ({ input }) => {
   *   return await userApi.getUser(input.userId);
   * }))
   * ```
   */
  withFetchUserData(actor: any) {
    this.actors.fetchUserData = actor;
    return this;
  }

  /**
   * Adds a generic data fetching actor with a predefined name.
   * This is a convenience method for common data loading operations.
   * @param actor - The actor implementation for fetching data
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withFetchData(fromPromise(async ({ input }) => {
   *   return await api.getData(input.endpoint);
   * }))
   * ```
   */
  withFetchData(actor: any) {
    this.actors.fetchData = actor;
    return this;
  }

  /**
   * Adds a function-based actor to the collection. Function actors
   * are executed when invoked and can perform various operations.
   * @param name - The unique identifier for this actor function
   * @param actorFunction - The function implementation of the actor
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withActorFunction('validator', ({ input }) => {
   *   return validateInput(input);
   * })
   * ```
   */
  withActorFunction(name: string, actorFunction: any) {
    this.actors[name] = actorFunction;
    return this;
  }

  /**
   * Adds a promise-based actor to the collection. Promise actors
   * are useful for asynchronous operations like API calls.
   * @param name - The unique identifier for this promise actor
   * @param promiseActor - The promise-based actor implementation
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withPromiseActor('apiCall', fromPromise(async ({ input }) => {
   *   return await fetch(input.url).then(res => res.json());
   * }))
   * ```
   */
  withPromiseActor(name: string, promiseActor: any) {
    this.actors[name] = promiseActor;
    return this;
  }

  /**
   * Adds a service-based actor to the collection. Service actors
   * can represent long-running processes or external services.
   * @param name - The unique identifier for this service actor
   * @param serviceActor - The service actor implementation
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withServiceActor('websocket', fromEventObservable(() => {
   *   return new Observable(subscriber => {
   *     const ws = new WebSocket('ws://localhost:8080');
   *     ws.onmessage = event => subscriber.next(event.data);
   *   });
   * }))
   * ```
   */
  withServiceActor(name: string, serviceActor: any) {
    this.actors[name] = serviceActor;
    return this;
  }

  /**
   * Adds multiple actors at once using a configuration object.
   * This is useful for bulk operations when you have many actors to add.
   * @param actorsConfig - Object containing multiple actor configurations
   * @returns The builder instance for method chaining
   * 
   * @example
   * ```typescript
   * builder.withActors({
   *   fetchUser: fromPromise(async () => await userApi.getUser()),
   *   validateForm: ({ input }) => validateFormData(input),
   *   saveData: fromPromise(async ({ input }) => await api.save(input))
   * })
   * ```
   */
  withActors(actorsConfig: Record<string, any>) {
    Object.assign(this.actors, actorsConfig);
    return this;
  }

  /**
   * Builds and returns the complete actors collection.
   * This collection can be used in XState machine configurations.
   * @returns Object containing all defined actor implementations
   * 
   * @example
   * ```typescript
   * const actors = builder
   *   .withActor('dataService', dataServiceActor)
   *   .withFetchUserData(userActor)
   *   .build();
   * ```
   */
  build() {
    return { ...this.actors };
  }
}

/**
 * Convenient alias for GenericActorsBuilder to maintain backward compatibility
 * and provide a shorter name for common usage.
 */
export const ActorsBuilder = GenericActorsBuilder;
