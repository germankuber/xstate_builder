import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';

// Enums for type safety - no strings
enum States {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

enum Events {
  FETCH = 'FETCH',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  RETRY = 'RETRY',
  RESET = 'RESET'
}

enum Tags {
  STABLE = 'STABLE',
  TRANSITIONING = 'TRANSITIONING',
  FINAL = 'FINAL'
}

// Example 8: Machine with tags using only builders and enums
const idleState = GenericStateBuilder.create<never>()
  .withTags(Tags.STABLE)
  .withTransition(Events.FETCH, States.LOADING)
  .build();

const loadingState = GenericStateBuilder.create<never>()
  .withTags(Tags.TRANSITIONING)
  .withTransition(Events.SUCCESS, States.SUCCESS)
  .withTransition(Events.ERROR, States.ERROR)
  .build();

const successState = GenericStateBuilder.create<never>()
  .withTags(Tags.FINAL, Tags.STABLE)
  .withTransition(Events.RESET, States.IDLE)
  .build();

const errorState = GenericStateBuilder.create<never>()
  .withTags(Tags.FINAL)
  .withTransition(Events.RETRY, States.LOADING)
  .withTransition(Events.RESET, States.IDLE)
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.IDLE, idleState)
  .withState(States.LOADING, loadingState)
  .withState(States.SUCCESS, successState)
  .withState(States.ERROR, errorState)
  .build();

const machine = GenericMachineBuilder.create<any, { type: Events }, States, never, never>('taggedMachine')
  .withInitialState(States.IDLE)
  .withStates(states)
  .build();

console.log('Machine with Tags:', JSON.stringify(machine, null, 2));
