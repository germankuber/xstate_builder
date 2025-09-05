import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';
import { GenericDelayedTransitionsBuilder } from '../../src/xstate-builders/DelayedTransitionsBuilder';
import { GenericActionsBuilder } from '../../src/xstate-builders/ActionsBuilder';
import { GenericDelaysBuilder } from '../../src/xstate-builders/DelaysBuilder';

// Enums for type safety - no strings
enum States {
  WAITING = 'WAITING',
  PROCESSING = 'PROCESSING',
  TIMEOUT = 'TIMEOUT',
  COMPLETED = 'COMPLETED'
}

enum Events {
  START = 'START',
  COMPLETE = 'COMPLETE',
  RESET = 'RESET'
}

enum Actions {
  LOG_START = 'LOG_START',
  LOG_TIMEOUT = 'LOG_TIMEOUT',
  LOG_COMPLETE = 'LOG_COMPLETE'
}

enum DelayKeys {
  PROCESSING_TIMEOUT = 'PROCESSING_TIMEOUT',
  AUTO_RESET = 'AUTO_RESET'
}

// Example 5: Machine with delayed transitions using only builders and enums
const delays = GenericDelaysBuilder.create<DelayKeys>()
  .withDelay(DelayKeys.PROCESSING_TIMEOUT, 5000)
  .withDelay(DelayKeys.AUTO_RESET, 3000)
  .build();

const actions = GenericActionsBuilder.create<Actions, any, { type: Events }>()
  .withAction(Actions.LOG_START, () => console.log('Processing started'))
  .withAction(Actions.LOG_TIMEOUT, () => console.log('Processing timed out'))
  .withAction(Actions.LOG_COMPLETE, () => console.log('Processing completed'))
  .build();

const processingAfter = GenericDelayedTransitionsBuilder.create<Actions>()
  .afterWithActions(DelayKeys.PROCESSING_TIMEOUT, [Actions.LOG_TIMEOUT], States.TIMEOUT)
  .build();

const timeoutAfter = GenericDelayedTransitionsBuilder.create<Actions>()
  .after(DelayKeys.AUTO_RESET, States.WAITING)
  .build();

const waitingState = GenericStateBuilder.create<Actions>()
  .withTransition(Events.START, States.PROCESSING, [Actions.LOG_START])
  .build();

const processingState = GenericStateBuilder.create<Actions>()
  .withAfter(processingAfter)
  .withTransition(Events.COMPLETE, States.COMPLETED, [Actions.LOG_COMPLETE])
  .build();

const timeoutState = GenericStateBuilder.create<Actions>()
  .withAfter(timeoutAfter)
  .withTransition(Events.RESET, States.WAITING)
  .build();

const completedState = GenericStateBuilder.create<Actions>()
  .withTransition(Events.RESET, States.WAITING)
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.WAITING, waitingState)
  .withState(States.PROCESSING, processingState)
  .withState(States.TIMEOUT, timeoutState)
  .withState(States.COMPLETED, completedState)
  .build();

const machine = GenericMachineBuilder.create<any, { type: Events }, States, Actions, never>('delayedProcessing')
  .withInitialState(States.WAITING)
  .withStates(states)
  .withActions(actions)
  .withDelays(delays)
  .build();

console.log('Delayed Transitions Machine:', JSON.stringify(machine, null, 2));
