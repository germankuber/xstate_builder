import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';
import { GenericActionsBuilder } from '../../src/xstate-builders/ActionsBuilder';
import { GenericGuardsBuilder } from '../../src/xstate-builders/GuardsBuilder';

// Enums for type safety - no strings
enum States {
  INACTIVE = 'INACTIVE',
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED'
}

enum Events {
  TOGGLE = 'TOGGLE',
  DISABLE = 'DISABLE',
  ENABLE = 'ENABLE'
}

enum Actions {
  LOG_TOGGLE = 'LOG_TOGGLE',
  LOG_DISABLE = 'LOG_DISABLE',
  LOG_ENABLE = 'LOG_ENABLE'
}

enum Guards {
  CAN_TOGGLE = 'CAN_TOGGLE',
  CAN_DISABLE = 'CAN_DISABLE'
}

interface Context {
  toggleCount: number;
  isEnabled: boolean;
}

// Example 4: Complete machine with actions and guards using only builders and enums
const actions = GenericActionsBuilder.create<Actions, Context, { type: Events }>()
  .withAction(Actions.LOG_TOGGLE, () => console.log('Toggled'))
  .withAction(Actions.LOG_DISABLE, () => console.log('Disabled'))
  .withAction(Actions.LOG_ENABLE, () => console.log('Enabled'))
  .build();

const guards = GenericGuardsBuilder.create<Guards, Context, { type: Events }>()
  .withGuard(Guards.CAN_TOGGLE, ({ context }) => context.toggleCount < 10)
  .withGuard(Guards.CAN_DISABLE, ({ context }) => context.isEnabled === true)
  .build();

const inactiveState = GenericStateBuilder.create<Actions>()
  .withTransition(Events.TOGGLE, States.ACTIVE, [Actions.LOG_TOGGLE], Guards.CAN_TOGGLE)
  .withTransition(Events.DISABLE, States.DISABLED, [Actions.LOG_DISABLE], Guards.CAN_DISABLE)
  .build();

const activeState = GenericStateBuilder.create<Actions>()
  .withTransition(Events.TOGGLE, States.INACTIVE, [Actions.LOG_TOGGLE], Guards.CAN_TOGGLE)
  .withTransition(Events.DISABLE, States.DISABLED, [Actions.LOG_DISABLE], Guards.CAN_DISABLE)
  .build();

const disabledState = GenericStateBuilder.create<Actions>()
  .withTransition(Events.ENABLE, States.INACTIVE, [Actions.LOG_ENABLE])
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.INACTIVE, inactiveState)
  .withState(States.ACTIVE, activeState)
  .withState(States.DISABLED, disabledState)
  .build();

const machine = GenericMachineBuilder.create<Context, { type: Events }, States, Actions, Guards>('completeToggle')
  .withInitialState(States.INACTIVE)
  .withContext({ toggleCount: 0, isEnabled: true })
  .withStates(states)
  .withActions(actions)
  .withGuards(guards)
  .build();

console.log('Complete Toggle Machine:', JSON.stringify(machine, null, 2));
