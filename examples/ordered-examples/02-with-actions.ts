import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';
import { GenericActionsBuilder } from '../../src/xstate-builders/ActionsBuilder';

// Enums for type safety - no strings
enum States {
  INACTIVE = 'INACTIVE',
  ACTIVE = 'ACTIVE'
}

enum Events {
  TOGGLE = 'TOGGLE'
}

enum Actions {
  LOG_TOGGLE = 'LOG_TOGGLE',
  NOTIFY_STATE_CHANGE = 'NOTIFY_STATE_CHANGE'
}

// Example 2: Machine with actions using only builders and enums
const actions = GenericActionsBuilder.create<Actions, any, { type: Events }>()
  .withAction(Actions.LOG_TOGGLE, () => console.log('Toggle action executed'))
  .withAction(Actions.NOTIFY_STATE_CHANGE, () => console.log('State changed'))
  .build();

const inactiveState = GenericStateBuilder.create<Actions>()
  .withTransition(Events.TOGGLE, States.ACTIVE, [Actions.LOG_TOGGLE, Actions.NOTIFY_STATE_CHANGE])
  .build();

const activeState = GenericStateBuilder.create<Actions>()
  .withTransition(Events.TOGGLE, States.INACTIVE, [Actions.LOG_TOGGLE, Actions.NOTIFY_STATE_CHANGE])
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.INACTIVE, inactiveState)
  .withState(States.ACTIVE, activeState)
  .build();

const machine = GenericMachineBuilder.create<any, { type: Events }, States, Actions, never>('toggleWithActions')
  .withInitialState(States.INACTIVE)
  .withStates(states)
  .withActions(actions)
  .build();

console.log('Toggle Machine with Actions:', JSON.stringify(machine, null, 2));
