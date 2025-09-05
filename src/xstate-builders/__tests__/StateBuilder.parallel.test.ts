import { GenericParallelRegionBuilder, GenericParallelRegionsBuilder, GenericStateBuilder, GenericStatesBuilder } from '../index';

describe('StateBuilder - Parallel States', () => {
  describe('Basic Parallel State Creation', () => {
    it('should create a basic parallel state with regions', () => {
      // Create validation region
      const validationStates = GenericStatesBuilder.create()
        .withState('idle', GenericStateBuilder.create().build())
        .withState('validating', GenericStateBuilder.create().build())
        .withState('valid', GenericStateBuilder.create().asFinalState().build())
        .withState('invalid', GenericStateBuilder.create().asFinalState().build())
        .build();

      const validationRegion = GenericParallelRegionBuilder.create()
        .withInitial('idle')
        .withStates(validationStates)
        .build();

      // Create submission region
      const submissionStates = GenericStatesBuilder.create()
        .withState('idle', GenericStateBuilder.create().build())
        .withState('submitting', GenericStateBuilder.create().build())
        .withState('submitted', GenericStateBuilder.create().asFinalState().build())
        .withState('failed', GenericStateBuilder.create().asFinalState().build())
        .build();

      const submissionRegion = GenericParallelRegionBuilder.create()
        .withInitial('idle')
        .withStates(submissionStates)
        .build();

      // Create parallel regions
      const regions = GenericParallelRegionsBuilder.create()
        .withRegion('validation', validationRegion)
        .withRegion('submission', submissionRegion)
        .build();

      // Create parallel state
      const parallelState = GenericStateBuilder.create()
        .asParallelStateWithRegions(regions)
        .build();

      expect(parallelState).toEqual({
        type: 'parallel',
        states: {
          validation: {
            initial: 'idle',
            states: {
              idle: {},
              validating: {},
              valid: { type: 'final' },
              invalid: { type: 'final' }
            }
          },
          submission: {
            initial: 'idle',
            states: {
              idle: {},
              submitting: {},
              submitted: { type: 'final' },
              failed: { type: 'final' }
            }
          }
        }
      });
    });

    it('should create parallel state with single region', () => {
      const states = GenericStatesBuilder.create()
        .withState('active', GenericStateBuilder.create().build())
        .withState('done', GenericStateBuilder.create().asFinalState().build())
        .build();

      const region = GenericParallelRegionBuilder.create()
        .withInitial('active')
        .withStates(states)
        .build();

      const regions = GenericParallelRegionsBuilder.create()
        .withRegion('main', region)
        .build();

      const parallelState = GenericStateBuilder.create()
        .asParallelStateWithRegions(regions)
        .build();

      expect(parallelState).toEqual({
        type: 'parallel',
        states: {
          main: {
            initial: 'active',
            states: {
              active: {},
              done: { type: 'final' }
            }
          }
        }
      });
    });
  });

  describe('Parallel State with Additional Features', () => {
    it('should create parallel state with tags and meta', () => {
      const states = GenericStatesBuilder.create()
        .withState('working', GenericStateBuilder.create().build())
        .withState('done', GenericStateBuilder.create().asFinalState().build())
        .build();

      const region = GenericParallelRegionBuilder.create()
        .withInitial('working')
        .withStates(states)
        .build();

      const regions = GenericParallelRegionsBuilder.create()
        .withRegion('main', region)
        .build();

      const parallelState = GenericStateBuilder.create()
        .asParallelStateWithRegions(regions)
        .withTag('parallel')
        .withTags('complex', 'multi-region')
        .withMeta({ component: 'ParallelComponent', complexity: 'high' })
        .build();

      expect(parallelState).toEqual({
        type: 'parallel',
        states: {
          main: {
            initial: 'working',
            states: {
              working: {},
              done: { type: 'final' }
            }
          }
        },
        tags: ['parallel', 'complex', 'multi-region'],
        meta: { component: 'ParallelComponent', complexity: 'high' }
      });
    });

    it('should create parallel state with entry and exit actions', () => {
      const states = GenericStatesBuilder.create()
        .withState('running', GenericStateBuilder.create().build())
        .withState('finished', GenericStateBuilder.create().asFinalState().build())
        .build();

      const region = GenericParallelRegionBuilder.create()
        .withInitial('running')
        .withStates(states)
        .build();

      const regions = GenericParallelRegionsBuilder.create()
        .withRegion('process', region)
        .build();

      const parallelState = GenericStateBuilder.create()
        .asParallelStateWithRegions(regions)
        .withEntry('startParallelProcess', 'initializeRegions')
        .withExit('cleanupParallelProcess', 'saveResults')
        .build();

      expect(parallelState).toEqual({
        type: 'parallel',
        states: {
          process: {
            initial: 'running',
            states: {
              running: {},
              finished: { type: 'final' }
            }
          }
        },
        entry: ['startParallelProcess', 'initializeRegions'],
        exit: ['cleanupParallelProcess', 'saveResults']
      });
    });

    it('should create parallel state with description', () => {
      const states = GenericStatesBuilder.create()
        .withState('active', GenericStateBuilder.create().build())
        .withState('completed', GenericStateBuilder.create().asFinalState().build())
        .build();

      const region = GenericParallelRegionBuilder.create()
        .withInitial('active')
        .withStates(states)
        .build();

      const regions = GenericParallelRegionsBuilder.create()
        .withRegion('main', region)
        .build();

      const parallelState = GenericStateBuilder.create()
        .asParallelStateWithRegions(regions)
        .withDescription('A parallel state that handles multiple concurrent processes')
        .build();

      expect(parallelState).toEqual({
        type: 'parallel',
        states: {
          main: {
            initial: 'active',
            states: {
              active: {},
              completed: { type: 'final' }
            }
          }
        },
        description: 'A parallel state that handles multiple concurrent processes'
      });
    });
  });

  describe('Complex Parallel States', () => {
    it('should create parallel state with multiple complex regions', () => {
      // Data loading region
      const dataStates = GenericStatesBuilder.create()
        .withState('idle', GenericStateBuilder.create()
          .withTransition('START_LOAD', 'loading', ['startDataLoad'])
          .build())
        .withState('loading', GenericStateBuilder.create()
          .withEntry('showDataLoader')
          .withExit('hideDataLoader')
          .withTransition('DATA_LOADED', 'loaded', ['setData'])
          .withTransition('DATA_ERROR', 'error', ['setDataError'])
          .build())
        .withState('loaded', GenericStateBuilder.create()
          .asFinalState()
          .withTag('success')
          .build())
        .withState('error', GenericStateBuilder.create()
          .asFinalState()
          .withTag('error')
          .withTransition('RETRY', 'loading', ['clearDataError'])
          .build())
        .build();

      const dataRegion = GenericParallelRegionBuilder.create()
        .withInitial('idle')
        .withStates(dataStates)
        .build();

      // User validation region
      const validationStates = GenericStatesBuilder.create()
        .withState('pending', GenericStateBuilder.create()
          .withTransition('START_VALIDATION', 'validating', ['startValidation'])
          .build())
        .withState('validating', GenericStateBuilder.create()
          .withEntry('showValidationSpinner')
          .withTransition('VALIDATION_SUCCESS', 'valid', ['setValidationResult'])
          .withTransition('VALIDATION_FAILED', 'invalid', ['setValidationError'])
          .build())
        .withState('valid', GenericStateBuilder.create()
          .asFinalState()
          .withTag('validated')
          .build())
        .withState('invalid', GenericStateBuilder.create()
          .asFinalState()
          .withTag('validation-error')
          .build())
        .build();

      const validationRegion = GenericParallelRegionBuilder.create()
        .withInitial('pending')
        .withStates(validationStates)
        .build();

      // UI state region
      const uiStates = GenericStatesBuilder.create()
        .withState('normal', GenericStateBuilder.create()
          .withTransition('MINIMIZE', 'minimized', ['minimizeUI'])
          .withTransition('MAXIMIZE', 'maximized', ['maximizeUI'])
          .build())
        .withState('minimized', GenericStateBuilder.create()
          .withTransition('RESTORE', 'normal', ['restoreUI'])
          .build())
        .withState('maximized', GenericStateBuilder.create()
          .withTransition('RESTORE', 'normal', ['restoreUI'])
          .asFinalState()
          .build())
        .build();

      const uiRegion = GenericParallelRegionBuilder.create()
        .withInitial('normal')
        .withStates(uiStates)
        .build();

      // Create parallel regions
      const regions = GenericParallelRegionsBuilder.create()
        .withRegion('dataLoading', dataRegion)
        .withRegion('userValidation', validationRegion)
        .withRegion('uiState', uiRegion)
        .build();

      // Create the complex parallel state
      const complexParallelState = GenericStateBuilder.create()
        .asParallelStateWithRegions(regions)
        .withTags('complex', 'multi-region', 'async')
        .withMeta({ 
          component: 'ComplexParallelView',
          regions: ['dataLoading', 'userValidation', 'uiState'],
          complexity: 'very-high'
        })
        .withDescription('Complex parallel state managing data loading, user validation, and UI state simultaneously')
        .withEntry('initializeComplexParallelState', 'logParallelStart')
        .withExit('cleanupComplexParallelState', 'logParallelEnd')
        .build();

      expect(complexParallelState.type).toBe('parallel');
      expect(complexParallelState.states).toHaveProperty('dataLoading');
      expect(complexParallelState.states).toHaveProperty('userValidation');
      expect(complexParallelState.states).toHaveProperty('uiState');
      expect(complexParallelState.tags).toEqual(['complex', 'multi-region', 'async']);
      expect(complexParallelState.meta).toEqual({
        component: 'ComplexParallelView',
        regions: ['dataLoading', 'userValidation', 'uiState'],
        complexity: 'very-high'
      });
      expect(complexParallelState.description).toBe('Complex parallel state managing data loading, user validation, and UI state simultaneously');
      expect(complexParallelState.entry).toEqual(['initializeComplexParallelState', 'logParallelStart']);
      expect(complexParallelState.exit).toEqual(['cleanupComplexParallelState', 'logParallelEnd']);

      // Verify region structures
      expect(complexParallelState.states.dataLoading.initial).toBe('idle');
      expect(complexParallelState.states.dataLoading.states).toHaveProperty('idle');
      expect(complexParallelState.states.dataLoading.states).toHaveProperty('loading');
      expect(complexParallelState.states.dataLoading.states).toHaveProperty('loaded');
      expect(complexParallelState.states.dataLoading.states).toHaveProperty('error');

      expect(complexParallelState.states.userValidation.initial).toBe('pending');
      expect(complexParallelState.states.userValidation.states).toHaveProperty('pending');
      expect(complexParallelState.states.userValidation.states).toHaveProperty('validating');
      expect(complexParallelState.states.userValidation.states).toHaveProperty('valid');
      expect(complexParallelState.states.userValidation.states).toHaveProperty('invalid');

      expect(complexParallelState.states.uiState.initial).toBe('normal');
      expect(complexParallelState.states.uiState.states).toHaveProperty('normal');
      expect(complexParallelState.states.uiState.states).toHaveProperty('minimized');
      expect(complexParallelState.states.uiState.states).toHaveProperty('maximized');
    });
  });

  describe('Real-world Examples', () => {
    it('should create file upload parallel state', () => {
      // File processing region
      const fileProcessingStates = GenericStatesBuilder.create()
        .withState('waiting', GenericStateBuilder.create()
          .withTransition('FILE_SELECTED', 'processing', ['startFileProcessing'])
          .build())
        .withState('processing', GenericStateBuilder.create()
          .withEntry('showProcessingProgress')
          .withTransition('PROCESSING_COMPLETE', 'processed', ['setProcessedFile'])
          .withTransition('PROCESSING_ERROR', 'error', ['setProcessingError'])
          .build())
        .withState('processed', GenericStateBuilder.create()
          .asFinalState()
          .withTag('file-ready')
          .build())
        .withState('error', GenericStateBuilder.create()
          .asFinalState()
          .withTag('processing-error')
          .build())
        .build();

      const fileProcessingRegion = GenericParallelRegionBuilder.create()
        .withInitial('waiting')
        .withStates(fileProcessingStates)
        .build();

      // Upload progress region
      const uploadStates = GenericStatesBuilder.create()
        .withState('idle', GenericStateBuilder.create()
          .withTransition('START_UPLOAD', 'uploading', ['initUpload'])
          .build())
        .withState('uploading', GenericStateBuilder.create()
          .withEntry('showUploadProgress')
          .withTransition('UPLOAD_COMPLETE', 'uploaded', ['setUploadResult'])
          .withTransition('UPLOAD_ERROR', 'failed', ['setUploadError'])
          .build())
        .withState('uploaded', GenericStateBuilder.create()
          .asFinalState()
          .withTag('upload-success')
          .build())
        .withState('failed', GenericStateBuilder.create()
          .asFinalState()
          .withTag('upload-error')
          .build())
        .build();

      const uploadRegion = GenericParallelRegionBuilder.create()
        .withInitial('idle')
        .withStates(uploadStates)
        .build();

      // Create parallel regions
      const regions = GenericParallelRegionsBuilder.create()
        .withRegion('fileProcessing', fileProcessingRegion)
        .withRegion('uploadProgress', uploadRegion)
        .build();

      // Create file upload parallel state
      const fileUploadState = GenericStateBuilder.create()
        .asParallelStateWithRegions(regions)
        .withTags('file-upload', 'parallel-processing')
        .withMeta({ 
          component: 'FileUploadWidget',
          maxFileSize: '10MB',
          supportedFormats: ['jpg', 'png', 'pdf']
        })
        .withDescription('Parallel state handling file processing and upload progress simultaneously')
        .build();

      expect(fileUploadState.type).toBe('parallel');
      expect(fileUploadState.states).toHaveProperty('fileProcessing');
      expect(fileUploadState.states).toHaveProperty('uploadProgress');
      expect(fileUploadState.tags).toEqual(['file-upload', 'parallel-processing']);
      expect(fileUploadState.meta).toEqual({
        component: 'FileUploadWidget',
        maxFileSize: '10MB',
        supportedFormats: ['jpg', 'png', 'pdf']
      });

      // Verify both regions are properly structured
      expect(fileUploadState.states.fileProcessing.initial).toBe('waiting');
      expect(fileUploadState.states.uploadProgress.initial).toBe('idle');
    });

    it('should create e-commerce checkout parallel state', () => {
      // Payment processing region
      const paymentStates = GenericStatesBuilder.create()
        .withState('idle', GenericStateBuilder.create()
          .withTransition('PROCESS_PAYMENT', 'processing', ['startPayment'])
          .build())
        .withState('processing', GenericStateBuilder.create()
          .withEntry('showPaymentSpinner')
          .withTransition('PAYMENT_SUCCESS', 'paid', ['setPaymentResult'])
          .withTransition('PAYMENT_FAILED', 'failed', ['setPaymentError'])
          .build())
        .withState('paid', GenericStateBuilder.create()
          .asFinalState()
          .withTag('payment-complete')
          .build())
        .withState('failed', GenericStateBuilder.create()
          .asFinalState()
          .withTag('payment-error')
          .build())
        .build();

      const paymentRegion = GenericParallelRegionBuilder.create()
        .withInitial('idle')
        .withStates(paymentStates)
        .build();

      // Inventory check region
      const inventoryStates = GenericStatesBuilder.create()
        .withState('checking', GenericStateBuilder.create()
          .withEntry('startInventoryCheck')
          .withTransition('ITEMS_AVAILABLE', 'available', ['setInventoryStatus'])
          .withTransition('ITEMS_UNAVAILABLE', 'unavailable', ['setInventoryError'])
          .build())
        .withState('available', GenericStateBuilder.create()
          .asFinalState()
          .withTag('inventory-ok')
          .build())
        .withState('unavailable', GenericStateBuilder.create()
          .asFinalState()
          .withTag('inventory-error')
          .build())
        .build();

      const inventoryRegion = GenericParallelRegionBuilder.create()
        .withInitial('checking')
        .withStates(inventoryStates)
        .build();

      // Shipping calculation region
      const shippingStates = GenericStatesBuilder.create()
        .withState('calculating', GenericStateBuilder.create()
          .withEntry('calculateShippingCost')
          .withTransition('SHIPPING_CALCULATED', 'calculated', ['setShippingCost'])
          .withTransition('SHIPPING_ERROR', 'error', ['setShippingError'])
          .build())
        .withState('calculated', GenericStateBuilder.create()
          .asFinalState()
          .withTag('shipping-ready')
          .build())
        .withState('error', GenericStateBuilder.create()
          .asFinalState()
          .withTag('shipping-error')
          .build())
        .build();

      const shippingRegion = GenericParallelRegionBuilder.create()
        .withInitial('calculating')
        .withStates(shippingStates)
        .build();

      // Create parallel regions
      const regions = GenericParallelRegionsBuilder.create()
        .withRegion('payment', paymentRegion)
        .withRegion('inventory', inventoryRegion)
        .withRegion('shipping', shippingRegion)
        .build();

      // Create checkout parallel state
      const checkoutState = GenericStateBuilder.create()
        .asParallelStateWithRegions(regions)
        .withTags('checkout', 'e-commerce', 'parallel')
        .withMeta({ 
          component: 'CheckoutWidget',
          timeout: 300000, // 5 minutes
          currency: 'USD'
        })
        .withDescription('Parallel checkout state handling payment, inventory, and shipping simultaneously')
        .withEntry('startCheckoutProcess')
        .withExit('cleanupCheckoutProcess')
        .build();

      expect(checkoutState.type).toBe('parallel');
      expect(checkoutState.states).toHaveProperty('payment');
      expect(checkoutState.states).toHaveProperty('inventory');
      expect(checkoutState.states).toHaveProperty('shipping');
      expect(checkoutState.tags).toEqual(['checkout', 'e-commerce', 'parallel']);

      // Verify all regions have proper initial states
      expect(checkoutState.states.payment.initial).toBe('idle');
      expect(checkoutState.states.inventory.initial).toBe('checking');
      expect(checkoutState.states.shipping.initial).toBe('calculating');
    });
  });

  describe('Error Handling', () => {
    it('should handle empty regions gracefully', () => {
      const emptyRegions = GenericParallelRegionsBuilder.create().build();
      
      const parallelState = GenericStateBuilder.create()
        .asParallelStateWithRegions(emptyRegions)
        .build();

      expect(parallelState).toEqual({
        type: 'parallel',
        states: {}
      });
    });

    it('should preserve builder chain after asParallelState', () => {
      const states = GenericStatesBuilder.create()
        .withState('active', GenericStateBuilder.create().build())
        .build();

      const region = GenericParallelRegionBuilder.create()
        .withInitial('active')
        .withStates(states)
        .build();

      const regions = GenericParallelRegionsBuilder.create()
        .withRegion('main', region)
        .build();

      const parallelState = GenericStateBuilder.create()
        .withTag('initial-tag')
        .asParallelStateWithRegions(regions)
        .withTag('after-parallel-tag')
        .withMeta({ addedAfter: true })
        .build();

      expect(parallelState.type).toBe('parallel');
      expect(parallelState.tags).toEqual(['initial-tag', 'after-parallel-tag']);
      expect(parallelState.meta).toEqual({ addedAfter: true });
    });
  });
});