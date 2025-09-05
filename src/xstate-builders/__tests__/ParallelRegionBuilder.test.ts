import { 
  GenericParallelRegionBuilder,
  GenericStatesBuilder,
  GenericStateBuilder
} from '../index';

describe('ParallelRegionBuilder', () => {
  describe('Basic Region Creation', () => {
    it('should create an empty region', () => {
      const region = GenericParallelRegionBuilder.create().build();
      expect(region).toEqual({});
    });

    it('should create a region with initial state', () => {
      const region = GenericParallelRegionBuilder.create()
        .withInitial('idle')
        .build();

      expect(region).toEqual({
        initial: 'idle'
      });
    });

    it('should create a region with simple transition', () => {
      const region = GenericParallelRegionBuilder.create()
        .withTransition('START', 'active')
        .build();

      expect(region).toEqual({
        on: {
          START: { target: 'active' }
        }
      });
    });

    it('should create a region with multiple transitions', () => {
      const region = GenericParallelRegionBuilder.create()
        .withTransition('START', 'active')
        .withTransition('STOP', 'inactive')
        .withTransition('RESET', 'initial')
        .build();

      expect(region).toEqual({
        on: {
          START: { target: 'active' },
          STOP: { target: 'inactive' },
          RESET: { target: 'initial' }
        }
      });
    });
  });

  describe('Region with States', () => {
    it('should create a region with nested states', () => {
      const idleState = GenericStateBuilder.create()
        .withTransition('ACTIVATE', 'active')
        .withTag('idle')
        .build();

      const activeState = GenericStateBuilder.create()
        .withTransition('DEACTIVATE', 'idle')
        .withTag('active')
        .build();

      const states = GenericStatesBuilder.create()
        .withState('idle', idleState)
        .withState('active', activeState)
        .build();

      const region = GenericParallelRegionBuilder.create()
        .withInitial('idle')
        .withStates(states)
        .build();

      expect(region).toEqual({
        initial: 'idle',
        states: {
          idle: {
            on: {
              ACTIVATE: { target: 'active' }
            },
            tags: ['idle']
          },
          active: {
            on: {
              DEACTIVATE: { target: 'idle' }
            },
            tags: ['active']
          }
        }
      });
    });

    it('should combine states with transitions', () => {
      const pausedState = GenericStateBuilder.create()
        .withTransition('PLAY', 'playing')
        .withTag('paused')
        .build();

      const playingState = GenericStateBuilder.create()
        .withTransition('PAUSE', 'paused')
        .withTransition('STOP', 'stopped')
        .withTag('playing')
        .build();

      const stoppedState = GenericStateBuilder.create()
        .withTransition('PLAY', 'playing')
        .withTag('stopped')
        .build();

      const states = GenericStatesBuilder.create()
        .withState('paused', pausedState)
        .withState('playing', playingState)
        .withState('stopped', stoppedState)
        .build();

      const region = GenericParallelRegionBuilder.create()
        .withInitial('paused')
        .withStates(states)
        .withTransition('RESET', 'paused')
        .build();

      expect(region).toEqual({
        initial: 'paused',
        states: {
          paused: {
            on: { PLAY: { target: 'playing' } },
            tags: ['paused']
          },
          playing: {
            on: { 
              PAUSE: { target: 'paused' },
              STOP: { target: 'stopped' }
            },
            tags: ['playing']
          },
          stopped: {
            on: { PLAY: { target: 'playing' } },
            tags: ['stopped']
          }
        },
        on: {
          RESET: { target: 'paused' }
        }
      });
    });
  });

  describe('Complex Regions', () => {
    it('should create a complex region with all features', () => {
      const loadingState = GenericStateBuilder.create()
        .withTransition('SUCCESS', 'success')
        .withTransition('ERROR', 'error')
        .withTag('loading')
        .build();

      const successState = GenericStateBuilder.create()
        .withType('final')
        .withTag('success')
        .build();

      const errorState = GenericStateBuilder.create()
        .withTransition('RETRY', 'loading')
        .withTag('error')
        .build();

      const states = GenericStatesBuilder.create()
        .withState('loading', loadingState)
        .withState('success', successState)
        .withState('error', errorState)
        .build();

      const region = GenericParallelRegionBuilder.create()
        .withInitial('loading')
        .withStates(states)
        .withTransition('RESTART', 'loading')
        .withTransition('CANCEL', 'error')
        .build();

      expect(region).toEqual({
        initial: 'loading',
        states: {
          loading: {
            on: {
              SUCCESS: { target: 'success' },
              ERROR: { target: 'error' }
            },
            tags: ['loading']
          },
          success: {
            type: 'final',
            tags: ['success']
          },
          error: {
            on: {
              RETRY: { target: 'loading' }
            },
            tags: ['error']
          }
        },
        on: {
          RESTART: { target: 'loading' },
          CANCEL: { target: 'error' }
        }
      });
    });

    it('should handle empty states with transitions', () => {
      const emptyStates = GenericStatesBuilder.create().build();

      const region = GenericParallelRegionBuilder.create()
        .withStates(emptyStates)
        .withTransition('EVENT', 'target')
        .build();

      expect(region).toEqual({
        states: {},
        on: {
          EVENT: { target: 'target' }
        }
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle region with only initial state', () => {
      const region = GenericParallelRegionBuilder.create()
        .withInitial('start')
        .build();

      expect(region).toEqual({
        initial: 'start'
      });
    });

    it('should handle region with only states', () => {
      const singleState = GenericStateBuilder.create()
        .withTag('single')
        .build();

      const states = GenericStatesBuilder.create()
        .withState('single', singleState)
        .build();

      const region = GenericParallelRegionBuilder.create()
        .withStates(states)
        .build();

      expect(region).toEqual({
        states: {
          single: {
            tags: ['single']
          }
        }
      });
    });

    it('should handle region with only transitions', () => {
      const region = GenericParallelRegionBuilder.create()
        .withTransition('EVENT1', 'target1')
        .withTransition('EVENT2', 'target2')
        .build();

      expect(region).toEqual({
        on: {
          EVENT1: { target: 'target1' },
          EVENT2: { target: 'target2' }
        }
      });
    });
  });

  describe('Real-world Examples', () => {
    it('should create a music player track region', () => {
      const pausedState = GenericStateBuilder.create()
        .withTransition('PLAY', 'playing')
        .withTransition('LOAD_TRACK', 'loading')
        .withTag('paused')
        .build();

      const playingState = GenericStateBuilder.create()
        .withTransition('PAUSE', 'paused')
        .withTransition('STOP', 'stopped')
        .withTransition('NEXT_TRACK', 'loading')
        .withTag('playing')
        .build();

      const loadingState = GenericStateBuilder.create()
        .withTransition('LOADED', 'paused')
        .withTransition('ERROR', 'error')
        .withTag('loading')
        .build();

      const stoppedState = GenericStateBuilder.create()
        .withTransition('PLAY', 'loading')
        .withTag('stopped')
        .build();

      const errorState = GenericStateBuilder.create()
        .withTransition('RETRY', 'loading')
        .withTransition('SKIP', 'loading')
        .withTag('error')
        .build();

      const states = GenericStatesBuilder.create()
        .withState('paused', pausedState)
        .withState('playing', playingState)
        .withState('loading', loadingState)
        .withState('stopped', stoppedState)
        .withState('error', errorState)
        .build();

      const trackRegion = GenericParallelRegionBuilder.create()
        .withInitial('stopped')
        .withStates(states)
        .withTransition('RESET', 'stopped')
        .withTransition('EMERGENCY_STOP', 'error')
        .build();

      expect(trackRegion.initial).toBe('stopped');
      expect(trackRegion.states).toHaveProperty('paused');
      expect(trackRegion.states).toHaveProperty('playing');
      expect(trackRegion.states).toHaveProperty('loading');
      expect(trackRegion.states).toHaveProperty('stopped');
      expect(trackRegion.states).toHaveProperty('error');
      expect(trackRegion.on).toHaveProperty('RESET');
      expect(trackRegion.on).toHaveProperty('EMERGENCY_STOP');
    });

    it('should create a volume control region', () => {
      const normalState = GenericStateBuilder.create()
        .withTransition('MUTE', 'muted')
        .withTransition('VOLUME_UP', 'high')
        .withTransition('VOLUME_DOWN', 'low')
        .withTag('normal')
        .build();

      const mutedState = GenericStateBuilder.create()
        .withTransition('UNMUTE', 'normal')
        .withTag('muted')
        .build();

      const highState = GenericStateBuilder.create()
        .withTransition('VOLUME_DOWN', 'normal')
        .withTransition('MUTE', 'muted')
        .withTag('high')
        .build();

      const lowState = GenericStateBuilder.create()
        .withTransition('VOLUME_UP', 'normal')
        .withTransition('MUTE', 'muted')
        .withTag('low')
        .build();

      const states = GenericStatesBuilder.create()
        .withState('normal', normalState)
        .withState('muted', mutedState)
        .withState('high', highState)
        .withState('low', lowState)
        .build();

      const volumeRegion = GenericParallelRegionBuilder.create()
        .withInitial('normal')
        .withStates(states)
        .withTransition('RESET_VOLUME', 'normal')
        .build();

      expect(volumeRegion).toEqual({
        initial: 'normal',
        states: {
          normal: {
            on: {
              MUTE: { target: 'muted' },
              VOLUME_UP: { target: 'high' },
              VOLUME_DOWN: { target: 'low' }
            },
            tags: ['normal']
          },
          muted: {
            on: {
              UNMUTE: { target: 'normal' }
            },
            tags: ['muted']
          },
          high: {
            on: {
              VOLUME_DOWN: { target: 'normal' },
              MUTE: { target: 'muted' }
            },
            tags: ['high']
          },
          low: {
            on: {
              VOLUME_UP: { target: 'normal' },
              MUTE: { target: 'muted' }
            },
            tags: ['low']
          }
        },
        on: {
          RESET_VOLUME: { target: 'normal' }
        }
      });
    });
  });
});
