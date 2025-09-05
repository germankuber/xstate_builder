import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';
import { GenericGuardsBuilder } from '../../src/xstate-builders/GuardsBuilder';

// Enums for type safety - no strings
enum States {
  INACTIVE = 'INACTIVE',
  ACTIVE = 'ACTIVE'
}

enum Events {
  TOGGLE = 'TOGGLE'
}

enum Guards {
  CAN_TOGGLE = 'CAN_TOGGLE',
  HAS_PERMISSION = 'HAS_PERMISSION'
}

interface Context {
  count: number;
  hasPermission: boolean;
}

// Example 3: Machine with guards using only builders and enums
const guards = GenericGuardsBuilder.create<Guards, Context, { type: Events }>()
  .withGuard(Guards.CAN_TOGGLE, ({ context }) => context.count < 5)
  .withGuard(Guards.HAS_PERMISSION, ({ context }) => context.hasPermission === true)
  .build();

const inactiveState = GenericStateBuilder.create<never>()
  .withTransition(Events.TOGGLE, States.ACTIVE, undefined, Guards.CAN_TOGGLE)
  .build();

const activeState = GenericStateBuilder.create<never>()
  .withTransition(Events.TOGGLE, States.INACTIVE, undefined, Guards.HAS_PERMISSION)
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.INACTIVE, inactiveState)
  .withState(States.ACTIVE, activeState)
  .build();

const machine = GenericMachineBuilder.create<Context, { type: Events }, States, never, Guards>('toggleWithGuards')
  .withInitialState(States.INACTIVE)
  .withContext({ count: 0, hasPermission: true })
  .withStates(states)
  .withGuards(guards)
  .build();

console.log('Toggle Machine with Guards:', JSON.stringify(machine, null, 2));
