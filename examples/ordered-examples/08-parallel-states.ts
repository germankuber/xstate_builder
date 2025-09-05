import { GenericMachineBuilder } from '../../src/xstate-builders/MachineBuilder';
import { GenericStatesBuilder } from '../../src/xstate-builders/StatesBuilder';
import { GenericStateBuilder } from '../../src/xstate-builders/StateBuilder';
import { GenericParallelRegionsBuilder } from '../../src/xstate-builders/ParallelRegionsBuilder';
import { GenericParallelRegionBuilder } from '../../src/xstate-builders/ParallelRegionBuilder';

// Enums for type safety - no strings
enum States {
  PARALLEL_STATE = 'PARALLEL_STATE'
}

enum Events {
  START = 'START',
  STOP = 'STOP'
}

enum RegionNames {
  AUDIO = 'AUDIO',
  VIDEO = 'VIDEO'
}

enum AudioStates {
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED'
}

enum VideoStates {
  BUFFERING = 'BUFFERING',
  PLAYING = 'PLAYING'
}

// Example 8: Parallel states using only builders and enums
const audioRegionStates = GenericStatesBuilder.create<AudioStates>()
  .withState(AudioStates.PLAYING, GenericStateBuilder.create<never>()
    .withTransition(Events.STOP, AudioStates.PAUSED)
    .build())
  .withState(AudioStates.PAUSED, GenericStateBuilder.create<never>()
    .withTransition(Events.START, AudioStates.PLAYING)
    .build())
  .build();

const videoRegionStates = GenericStatesBuilder.create<VideoStates>()
  .withState(VideoStates.BUFFERING, GenericStateBuilder.create<never>()
    .withTransition(Events.START, VideoStates.PLAYING)
    .build())
  .withState(VideoStates.PLAYING, GenericStateBuilder.create<never>()
    .withTransition(Events.STOP, VideoStates.BUFFERING)
    .build())
  .build();

const audioRegion = GenericParallelRegionBuilder.create(RegionNames.AUDIO)
  .withInitialState(AudioStates.PLAYING)
  .withStates(audioRegionStates)
  .build();

const videoRegion = GenericParallelRegionBuilder.create(RegionNames.VIDEO)
  .withInitialState(VideoStates.BUFFERING)
  .withStates(videoRegionStates)
  .build();

const parallelRegions = GenericParallelRegionsBuilder.create()
  .withRegion(RegionNames.AUDIO, audioRegion)
  .withRegion(RegionNames.VIDEO, videoRegion)
  .build();

const parallelState = GenericStateBuilder.create<never>()
  .withType('parallel')
  .withStates(parallelRegions)
  .build();

const states = GenericStatesBuilder.create<States>()
  .withState(States.PARALLEL_STATE, parallelState)
  .build();

const machine = GenericMachineBuilder.create<any, { type: Events }, States, never, never>('mediaPlayer')
  .withInitialState(States.PARALLEL_STATE)
  .withStates(states)
  .build();

console.log('Parallel States Machine:', JSON.stringify(machine, null, 2));
