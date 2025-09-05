import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';
import { GenericMetaBuilder } from '../../src/xstate-builders/MetaBuilder';

// Enums for type safety - no strings
enum States {
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

enum Events {
  FETCH = 'FETCH',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  RETRY = 'RETRY'
}

enum Components {
  DATA_LOADER = 'DATA_LOADER',
  SUCCESS_VIEW = 'SUCCESS_VIEW',
  ERROR_VIEW = 'ERROR_VIEW'
}

enum Levels {
  INFO = 'INFO',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

// Example 6: Machine with metadata using only builders and enums
const loadingMeta = GenericMetaBuilder.create()
  .withComponent(Components.DATA_LOADER)
  .withLevel(Levels.INFO)
  .withProperty('isLoading', true)
  .build();

const successMeta = GenericMetaBuilder.create()
  .withComponent(Components.SUCCESS_VIEW)
  .withLevel(Levels.SUCCESS)
  .withProperty('hasData', true)
  .build();

const errorMeta = GenericMetaBuilder.create()
  .withComponent(Components.ERROR_VIEW)
  .withLevel(Levels.ERROR)
  .withProperty('canRetry', true)
  .build();

const loadingState = GenericStateBuilder.create<never>()
  .withMeta(loadingMeta)
  .withTransition(Events.SUCCESS, States.SUCCESS)
  .withTransition(Events.ERROR, States.ERROR)
  .build();

const successState = GenericStateBuilder.create<never>()
  .withMeta(successMeta)
  .withTransition(Events.FETCH, States.LOADING)
  .build();

const errorState = GenericStateBuilder.create<never>()
  .withMeta(errorMeta)
  .withTransition(Events.RETRY, States.LOADING)
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.LOADING, loadingState)
  .withState(States.SUCCESS, successState)
  .withState(States.ERROR, errorState)
  .build();

const machine = GenericMachineBuilder.create<any, { type: Events }, States, never, never>('dataFetcher')
  .withInitialState(States.LOADING)
  .withStates(states)
  .build();

console.log('Machine with Metadata:', JSON.stringify(machine, null, 2));
