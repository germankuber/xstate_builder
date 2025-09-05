import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';
import { GenericActionsBuilder } from '../../src/xstate-builders/ActionsBuilder';
import { GenericGuardsBuilder } from '../../src/xstate-builders/GuardsBuilder';
import { GenericDelayedTransitionsBuilder } from '../../src/xstate-builders/DelayedTransitionsBuilder';
import { GenericMetaBuilder } from '../../src/xstate-builders/MetaBuilder';

// Enums for type safety - no strings
enum States {
  INITIALIZING = 'INITIALIZING',
  AUTHENTICATING = 'AUTHENTICATING',
  LOADING_DATA = 'LOADING_DATA',
  READY = 'READY',
  ERROR = 'ERROR',
  LOGGED_OUT = 'LOGGED_OUT'
}

enum Events {
  INIT = 'INIT',
  AUTH_SUCCESS = 'AUTH_SUCCESS',
  AUTH_FAILURE = 'AUTH_FAILURE',
  DATA_LOADED = 'DATA_LOADED',
  DATA_ERROR = 'DATA_ERROR',
  LOGOUT = 'LOGOUT',
  RETRY = 'RETRY'
}

enum Actions {
  START_AUTH = 'START_AUTH',
  LOAD_USER_DATA = 'LOAD_USER_DATA',
  CLEAR_DATA = 'CLEAR_DATA',
  LOG_ERROR = 'LOG_ERROR',
  RESET_ERROR_COUNT = 'RESET_ERROR_COUNT'
}

enum Guards {
  HAS_VALID_TOKEN = 'HAS_VALID_TOKEN',
  CAN_RETRY = 'CAN_RETRY',
  IS_AUTHENTICATED = 'IS_AUTHENTICATED'
}

enum DelayKeys {
  AUTH_TIMEOUT = 'AUTH_TIMEOUT',
  RETRY_DELAY = 'RETRY_DELAY'
}

enum Components {
  LOGIN_FORM = 'LOGIN_FORM',
  DASHBOARD = 'DASHBOARD',
  ERROR_PAGE = 'ERROR_PAGE'
}

enum Levels {
  INFO = 'INFO',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

interface Context {
  user: any;
  errorCount: number;
  token: string | null;
  isAuthenticated: boolean;
}

// Example 9: Complex real-world application machine using only builders and enums
const actions = GenericActionsBuilder.create<Actions, Context, { type: Events }>()
  .withAction(Actions.START_AUTH, () => console.log('Starting authentication'))
  .withAction(Actions.LOAD_USER_DATA, () => console.log('Loading user data'))
  .withAction(Actions.CLEAR_DATA, () => console.log('Clearing user data'))
  .withAction(Actions.LOG_ERROR, () => console.log('Logging error'))
  .withAssignAction(Actions.RESET_ERROR_COUNT, { errorCount: 0 })
  .build();

const guards = GenericGuardsBuilder.create<Guards, Context, { type: Events }>()
  .withGuard(Guards.HAS_VALID_TOKEN, ({ context }) => context.token !== null)
  .withGuard(Guards.CAN_RETRY, ({ context }) => context.errorCount < 3)
  .withGuard(Guards.IS_AUTHENTICATED, ({ context }) => context.isAuthenticated === true)
  .build();

const authTimeout = GenericDelayedTransitionsBuilder.create<Actions>()
  .afterWithActions(DelayKeys.AUTH_TIMEOUT, [Actions.LOG_ERROR], States.ERROR)
  .build();

const retryDelay = GenericDelayedTransitionsBuilder.create<Actions>()
  .after(DelayKeys.RETRY_DELAY, States.AUTHENTICATING)
  .build();

const loginMeta = GenericMetaBuilder.create()
  .withComponent(Components.LOGIN_FORM)
  .withLevel(Levels.INFO)
  .build();

const dashboardMeta = GenericMetaBuilder.create()
  .withComponent(Components.DASHBOARD)
  .withLevel(Levels.SUCCESS)
  .build();

const errorMeta = GenericMetaBuilder.create()
  .withComponent(Components.ERROR_PAGE)
  .withLevel(Levels.ERROR)
  .build();

const initializingState = GenericStateBuilder.create<Actions>()
  .withEntry(Actions.RESET_ERROR_COUNT)
  .withTransition(Events.INIT, States.AUTHENTICATING, [Actions.START_AUTH])
  .build();

const authenticatingState = GenericStateBuilder.create<Actions>()
  .withMeta(loginMeta)
  .withAfter(authTimeout)
  .withTransition(Events.AUTH_SUCCESS, States.LOADING_DATA, [Actions.LOAD_USER_DATA], Guards.HAS_VALID_TOKEN)
  .withTransition(Events.AUTH_FAILURE, States.ERROR, [Actions.LOG_ERROR])
  .build();

const loadingDataState = GenericStateBuilder.create<Actions>()
  .withTransition(Events.DATA_LOADED, States.READY)
  .withTransition(Events.DATA_ERROR, States.ERROR, [Actions.LOG_ERROR])
  .build();

const readyState = GenericStateBuilder.create<Actions>()
  .withMeta(dashboardMeta)
  .withTransition(Events.LOGOUT, States.LOGGED_OUT, [Actions.CLEAR_DATA])
  .build();

const errorState = GenericStateBuilder.create<Actions>()
  .withMeta(errorMeta)
  .withAfter(retryDelay)
  .withTransition(Events.RETRY, States.AUTHENTICATING, undefined, Guards.CAN_RETRY)
  .withTransition(Events.LOGOUT, States.LOGGED_OUT, [Actions.CLEAR_DATA])
  .build();

const loggedOutState = GenericStateBuilder.create<Actions>()
  .withTransition(Events.INIT, States.INITIALIZING)
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.INITIALIZING, initializingState)
  .withState(States.AUTHENTICATING, authenticatingState)
  .withState(States.LOADING_DATA, loadingDataState)
  .withState(States.READY, readyState)
  .withState(States.ERROR, errorState)
  .withState(States.LOGGED_OUT, loggedOutState)
  .build();

const machine = GenericMachineBuilder.create<Context, { type: Events }, States, Actions, Guards>('applicationMachine')
  .withInitialState(States.INITIALIZING)
  .withContext({
    user: null,
    errorCount: 0,
    token: null,
    isAuthenticated: false
  })
  .withStates(states)
  .withActions(actions)
  .withGuards(guards)
  .build();

console.log('Complex Application Machine:', JSON.stringify(machine, null, 2));
