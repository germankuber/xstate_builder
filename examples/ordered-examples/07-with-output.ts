import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';
import { GenericOutputBuilder } from '../../src/xstate-builders/OutputBuilder';

// Enums for type safety - no strings
enum States {
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED'
}

enum Events {
  COMPLETE = 'COMPLETE',
  FAIL = 'FAIL'
}

enum Status {
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

enum Messages {
  PROCESS_COMPLETED = 'PROCESS_COMPLETED',
  PROCESS_FAILED = 'PROCESS_FAILED'
}

// Example 7: Final states with output using only builders and enums
const successOutput = GenericOutputBuilder.create()
  .withStatus(Status.SUCCESS)
  .withMessage(Messages.PROCESS_COMPLETED)
  .withResult({ data: 'processed successfully' })
  .withTimestamp()
  .build();

const failedOutput = GenericOutputBuilder.create()
  .withStatus(Status.ERROR)
  .withMessage(Messages.PROCESS_FAILED)
  .withError('Processing failed')
  .withRetryable(true)
  .withTimestamp()
  .build();

const processingState = GenericStateBuilder.create<never>()
  .withTransition(Events.COMPLETE, States.SUCCESS)
  .withTransition(Events.FAIL, States.FAILED)
  .build();

const successState = GenericStateBuilder.create<never>()
  .withType('final')
  .withOutput(successOutput)
  .build();

const failedState = GenericStateBuilder.create<never>()
  .withType('final')
  .withOutput(failedOutput)
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.PROCESSING, processingState)
  .withState(States.SUCCESS, successState)
  .withState(States.FAILED, failedState)
  .build();

const machine = GenericMachineBuilder.create<any, { type: Events }, States, never, never>('processingMachine')
  .withInitialState(States.PROCESSING)
  .withStates(states)
  .build();

console.log('Machine with Output:', JSON.stringify(machine, null, 2));
