import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';

// Enums for type safety - no strings
enum States {
  INACTIVE = 'INACTIVE',
  ACTIVE = 'ACTIVE'
}

enum Events {
  TOGGLE = 'TOGGLE'
}

// Example 1: Basic toggle machine using only builders and enums
const inactiveState = GenericStateBuilder.create<never>()
  .withTransition(Events.TOGGLE, States.ACTIVE)
  .build();

const activeState = GenericStateBuilder.create<never>()
  .withTransition(Events.TOGGLE, States.INACTIVE)
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.INACTIVE, inactiveState)
  .withState(States.ACTIVE, activeState)
  .build();

const machine = GenericMachineBuilder.create<any, { type: Events }, States, never, never>('basicToggle')
  .withInitialState(States.INACTIVE)
  .withStates(states)
  .build();

console.log('Basic Toggle Machine:', JSON.stringify(machine, null, 2));
