
/**
 * Builder for configuring outputs of final XState states.
 * Allows fluent creation and customization of output objects for state machine results.
 *
 * @example
 * ```typescript
 * const output = GenericOutputBuilder.create()
 *   .withStatus('success')
 *   .withResult({ data: 123 })
 *   .withMessage('Completed')
 *   .build();
 * ```
 */
export class GenericOutputBuilder {
  private outputConfig: Record<string, any> = {};

  /**
   * Creates a new instance of GenericOutputBuilder.
   * @returns A new GenericOutputBuilder instance
   */
  static create() {
    return new GenericOutputBuilder();
  }

  /**
   * Sets the status property in the output.
   * @param status - The status string (e.g., 'success', 'error')
   * @returns The builder instance for method chaining
   * @example
   * builder.withStatus('success')
   */
  withStatus(status: string) {
    this.outputConfig.status = status;
    return this;
  }

  /**
   * Sets the result property in the output.
   * @param result - The result value (any type)
   * @returns The builder instance for method chaining
   * @example
   * builder.withResult({ data: 123 })
   */
  withResult(result: any) {
    this.outputConfig.result = result;
    return this;
  }

  /**
   * Sets the message property in the output.
   * @param message - The message string
   * @returns The builder instance for method chaining
   * @example
   * builder.withMessage('Completed')
   */
  withMessage(message: string) {
    this.outputConfig.message = message;
    return this;
  }

  /**
   * Sets the code property in the output.
   * @param code - The code string
   * @returns The builder instance for method chaining
   * @example
   * builder.withCode('ERR_001')
   */
  withCode(code: string) {
    this.outputConfig.code = code;
    return this;
  }

  /**
   * Sets the timestamp property in the output.
   * @param timestamp - The timestamp in milliseconds (defaults to Date.now())
   * @returns The builder instance for method chaining
   * @example
   * builder.withTimestamp()
   */
  withTimestamp(timestamp?: number) {
    this.outputConfig.timestamp = timestamp || Date.now();
    return this;
  }

  /**
   * Sets the processedItems property in the output.
   * @param count - The number of processed items
   * @returns The builder instance for method chaining
   * @example
   * builder.withProcessedItems(10)
   */
  withProcessedItems(count: number) {
    this.outputConfig.processedItems = count;
    return this;
  }

  /**
   * Sets the duration property in the output.
   * @param duration - The duration in milliseconds
   * @returns The builder instance for method chaining
   * @example
   * builder.withDuration(200)
   */
  withDuration(duration: number) {
    this.outputConfig.duration = duration;
    return this;
  }

  /**
   * Sets the error property in the output.
   * @param error - The error message string
   * @returns The builder instance for method chaining
   * @example
   * builder.withError('Something went wrong')
   */
  withError(error: string) {
    this.outputConfig.error = error;
    return this;
  }

  /**
   * Sets the retryable property in the output.
   * @param retryable - Whether the output is retryable
   * @returns The builder instance for method chaining
   * @example
   * builder.withRetryable(true)
   */
  withRetryable(retryable: boolean) {
    this.outputConfig.retryable = retryable;
    return this;
  }

  /**
   * Adds a custom property to the output.
   * @param key - The property key
   * @param value - The property value
   * @returns The builder instance for method chaining
   * @example
   * builder.withProperty('custom', 42)
   */
  withProperty(key: string, value: any) {
    this.outputConfig[key] = value;
    return this;
  }

  /**
   * Builds and returns the output object.
   * @returns The constructed output object
   * @example
   * const output = builder.build();
   */
  build() {
    return { ...this.outputConfig };
  }
}
