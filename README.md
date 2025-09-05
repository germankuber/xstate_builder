# 🎯 XState Builders

A complete **fluent builder pattern library** for creating XState v5+ state machines with full TypeScript support. Build complex state machines using an intuitive, type-safe API that makes XState more approachable and maintainable.

![Build Status](https://img.shields.io/badge/build-passing-green)
![TypeScript](https://img.shields.io/badge/typescript-4.9+-blue)
![XState](https://img.shields.io/badge/xstate-v5+-purple)
![License](https://img.shields.io/badge/license-MIT-green)
![Coverage](https://img.shields.io/badge/coverage-79%25-green)

## ✨ Features

- 🏗️ **Fluent Builder Pattern**: Intuitive, chainable API for constructing state machines
- 🎯 **Full TypeScript Support**: Complete type safety with intelligent autocompletion
- 🏷️ **Advanced State Features**: Tags, meta, descriptions, outputs, and more
- ⏰ **Delayed Transitions**: Built-in support for time-based transitions with actions and guards
- 🔄 **Always Transitions**: Automatic state transitions with conditional logic
- 📦 **Multi-Format Builds**: CommonJS, ES Modules, and UMD distributions
- 🧪 **Comprehensive Tests**: 425+ tests with 79% branch coverage
- 📚 **Live Examples**: Interactive React examples included
- 🎭 **Actor Support**: Full support for XState v5 actors and invocations
- 🛡️ **Guards & Actions**: Rich support for guards, actions, and context manipulation

## 🚀 Quick Start

### Installation

```bash
npm install xstate-builders-gk xstate
```

### Basic Usage

```typescript
import { 
  GenericMachineBuilder,
  GenericStateBuilder,
  GenericStatesBuilder,
  GenericActionsBuilder
} from 'xstate-builders-gk';

// Create actions with full type safety
const actions = GenericActionsBuilder.create()
  .withAssignAction('startLoading', { isLoading: true, progress: 0 })
  .withAssignAction('updateProgress', ({ progress }) => ({ progress: progress + 10 }))
  .withAssignAction('completeLoading', { isLoading: false, result: 'success' })
  .withSendAction('notifyParent', { type: 'LOADING_COMPLETE' })
  .build();

// Create sophisticated states
const idleState = GenericStateBuilder.create()
  .withTag('ready')
  .withDescription('Waiting for user action')
  .withMeta({ color: 'blue', priority: 'low' })
  .withTransition('START', 'loading', ['startLoading'])
  .build();

const loadingState = GenericStateBuilder.create()
  .withTags('loading', 'visible', 'active')
  .withEntry(['startLoading'])
  .withExit(['cleanup'])
  .withAfter(
    GenericDelayedTransitionsBuilder.create()
      .afterWithActions(1000, ['updateProgress'])
      .afterWithActionsAndGuard(5000, ['completeLoading'], 'hasData', 'success')
      .after(10000, 'timeout') // Fallback timeout
      .build()
  )
  .withAlways('error', 'hasError')  // Auto-transition on error
  .build();

const successState = GenericStateBuilder.create()
  .asFinalStateWithOutput({ 
    status: 'completed', 
    timestamp: Date.now(),
    result: 'Processing finished successfully' 
  })
  .withTag('success')
  .withDescription('Task completed successfully')
  .build();

const errorState = GenericStateBuilder.create()
  .withTags('error', 'recoverable')
  .withDescription('An error occurred during processing')
  .withTransition('RETRY', 'idle', ['clearError'])
  .build();

const timeoutState = GenericStateBuilder.create()
  .withTags('error', 'timeout')
  .withDescription('Operation timed out')
  .withTransition('RETRY', 'idle', ['clearError'])
  .build();

// Build the complete machine
const machine = GenericMachineBuilder.create()
  .withId('advancedProcessor')
  .withInitial('idle')
  .withContext({ 
    isLoading: false, 
    progress: 0, 
    result: null,
    error: null 
  })
  .withStates(
    GenericStatesBuilder.create()
      .withState('idle', idleState)
      .withState('loading', loadingState)
      .withState('success', successState)
      .withState('error', errorState)
      .withState('timeout', timeoutState)
      .build()
  )
  .withActions(actions)
  .withGuards(
    GenericGuardsBuilder.create()
      .withGuard('hasData', ({ context }) => context.result !== null)
      .withGuard('hasError', ({ context }) => context.error !== null)
      .build()
  )
  .build();
```

## 📚 Complete API Reference

### 🏗️ MachineBuilder

```typescript
const machine = GenericMachineBuilder.create()
  .withId('myMachine')
  .withInitial('idle')
  .withContext({ count: 0 })
  .withStates(statesBuilder.build())
  .withActions(actionsBuilder.build())
  .withGuards(guardsBuilder.build())
  .withActors(actorsBuilder.build())
  .withDelays({ SHORT: 1000, LONG: 5000 })
  .build();
```

### 🎭 StateBuilder - Complete Features

```typescript
const advancedState = GenericStateBuilder.create()
  // Basic state configuration
  .withType('compound')  // 'atomic', 'compound', 'parallel', 'final', 'history'
  .withDescription('A sophisticated state with all features')
  
  // Tags for state identification
  .withTag('important')
  .withTags('loading', 'visible', 'critical')
  
  // Metadata for UI and other purposes
  .withMeta({ 
    component: 'LoadingSpinner',
    color: 'blue',
    timeout: 5000,
    level: 'high'
  })
  
  // Output for final states
  .withOutput({ 
    status: 'completed',
    data: [1, 2, 3],
    timestamp: Date.now()
  })
  // Or mark as final with output
  .asFinalStateWithOutput({ result: 'success' })
  
  // Entry and exit actions
  .withEntry(['enterAction', 'logEntry'])
  .withExit(['exitAction', 'cleanup'])
  
  // Transitions
  .withTransition('EVENT', 'nextState')
  .withTransition('EVENT_WITH_ACTIONS', 'target', ['action1', 'action2'])
  .withTransition('EVENT_WITH_GUARD', 'target', [], 'myGuard')
  .withTransition('COMPLEX_EVENT', 'target', ['action'], 'guard')
  
  // Delayed transitions (after)
  .withAfter(
    GenericDelayedTransitionsBuilder.create()
      .after(1000, 'timeout')  // Simple delay
      .afterWithActions(2000, ['logTimeout'], 'slowTimeout')
      .afterWithGuard(3000, 'isStillActive', 'conditionalTimeout')
      .afterWithActionsAndGuard(5000, ['validate'], 'isValid', 'success')
      // Using delay references
      .afterWithActions('SHORT_DELAY', ['showWarning'], 'warning')
      .build()
  )
  
  // Always transitions (automatic)
  .withAlways('autoTarget')  // Unconditional
  .withAlways('conditionalTarget', 'shouldTransition')  // With guard
  
  // Actor invocations
  .withInvoke({
    id: 'dataService',
    src: 'fetchData',
    onDone: { target: 'success', actions: ['handleData'] },
    onError: { target: 'error', actions: ['handleError'] }
  })
  
  .build();
```

### ⏰ DelayedTransitionsBuilder

```typescript
const delayedTransitions = GenericDelayedTransitionsBuilder.create()
  // Basic delays
  .after(1000, 'timeout')
  .after('CUSTOM_DELAY', 'namedTimeout')
  
  // With actions
  .afterWithActions(2000, ['logTimeout', 'clearData'])
  .afterWithActions(1500, ['saveState'], 'timeout')
  .afterWithActions('SHORT_DELAY', ['showWarning'], 'warning')
  
  // With guards
  .afterWithGuard(3000, 'isValid', 'success')
  .afterWithGuard('LONG_DELAY', 'stillWaiting', 'giveUp')
  
  // With both actions and guards
  .afterWithActionsAndGuard(2000, ['validate'], 'isReady', 'proceed')
  .afterWithActionsAndGuard('MEDIUM_DELAY', ['log'], 'canLog', 'logged')
  
  // Without target (just actions)
  .afterWithActions(1000, ['logEvent'])
  .afterWithActionsAndGuard(500, ['quickAction'], 'shouldAct')
  
  .build();
```

### 🎬 ActionsBuilder - Rich Actions Support

```typescript
const actions = GenericActionsBuilder.create()
  // Assign actions
  .withAssignAction('setLoading', { isLoading: true })
  .withAssignAction('updateUser', ({ user }) => ({ 
    user: { ...user, lastLogin: Date.now() } 
  }))
  
  // Send actions
  .withSendAction('notifyParent', { type: 'CHILD_UPDATED' })
  .withSendAction('delayedEvent', { type: 'DELAYED' }, { delay: 1000 })
  .withSendAction('targetedEvent', { type: 'MESSAGE' }, { to: 'childActor' })
  
  // Spawn child actors
  .withSpawnChildAction('spawnWorker', 'workerMachine')
  .withSpawnChildAction('spawnWithId', 'taskMachine', { id: 'task-1' })
  
  // Custom actions
  .withAction('customAction', ({ context, event }) => {
    console.log('Custom action executed', { context, event });
  })
  
  .build();
```

### 🛡️ GuardsBuilder

```typescript
const guards = GenericGuardsBuilder.create()
  .withGuard('isAuthorized', ({ context }) => context.user?.isAdmin === true)
  .withGuard('hasValidData', ({ context, event }) => {
    return context.data && event.type === 'VALIDATE';
  })
  .withGuard('isNotEmpty', ({ context }) => Object.keys(context).length > 0)
  .build();
```

### 🎭 ActorsBuilder

```typescript
const actors = GenericActorsBuilder.create()
  .withActor('dataFetcher', 'fetchDataService')
  .withActor('webSocketService', 'webSocketActor')
  .withActors({
    timer: 'timerService',
    validator: 'validationService'
  })
  .build();
```

### ⏱️ DelaysBuilder

```typescript
const delays = GenericDelaysBuilder.create()
  .withDelay('SHORT', 1000)
  .withDelay('MEDIUM', 5000)
  .withDelay('LONG', 10000)
  .withDelays({
    CUSTOM_SHORT: 500,
    CUSTOM_LONG: 15000,
    DYNAMIC: ({ context }) => context.timeout || 2000
  })
  .build();
```

### 🏗️ StatesBuilder

```typescript
const states = GenericStatesBuilder.create()
  .withState('idle', idleState)
  .withState('loading', loadingState)
  .withState('success', successState)
  .withState('error', errorState)
  .build();
```

## 🎯 Advanced Examples

### Complex State Machine with All Features

```typescript
import {
  GenericMachineBuilder,
  GenericStateBuilder,
  GenericStatesBuilder,
  GenericActionsBuilder,
  GenericGuardsBuilder,
  GenericActorsBuilder,
  GenericDelaysBuilder,
  GenericDelayedTransitionsBuilder
} from 'xstate-builders-gk';

// Full-featured e-commerce checkout machine
const checkoutMachine = GenericMachineBuilder.create()
  .withId('ecommerceCheckout')
  .withInitial('idle')
  .withContext({
    cart: [],
    user: null,
    paymentMethod: null,
    shippingAddress: null,
    orderTotal: 0,
    error: null
  })
  .withStates(
    GenericStatesBuilder.create()
      .withState('idle', 
        GenericStateBuilder.create()
          .withTag('ready')
          .withDescription('Ready to start checkout process')
          .withMeta({ step: 1, title: 'Cart Review' })
          .withTransition('START_CHECKOUT', 'validatingCart', ['validateCart'])
          .build()
      )
      .withState('validatingCart',
        GenericStateBuilder.create()
          .withTags('loading', 'validation')
          .withDescription('Validating cart contents and availability')
          .withEntry(['showLoader'])
          .withExit(['hideLoader'])
          .withInvoke({
            id: 'cartValidator',
            src: 'validateCartItems',
            onDone: { 
              target: 'collectingShipping', 
              actions: ['setValidatedCart'] 
            },
            onError: { 
              target: 'cartError', 
              actions: ['setCartError'] 
            }
          })
          .withAfter(
            GenericDelayedTransitionsBuilder.create()
              .afterWithActions(30000, ['logTimeout'], 'timeout')
              .build()
          )
          .build()
      )
      .withState('collectingShipping',
        GenericStateBuilder.create()
          .withTags('form', 'shipping')
          .withMeta({ step: 2, title: 'Shipping Information' })
          .withTransition('SUBMIT_SHIPPING', 'validatingShipping', ['setShipping'])
          .withTransition('BACK', 'idle')
          .withAlways('collectingPayment', 'hasValidShipping')
          .build()
      )
      .withState('validatingShipping',
        GenericStateBuilder.create()
          .withTags('loading', 'validation', 'shipping')
          .withInvoke({
            id: 'shippingValidator',
            src: 'validateShippingAddress',
            onDone: { target: 'collectingPayment' },
            onError: { target: 'shippingError', actions: ['setShippingError'] }
          })
          .build()
      )
      .withState('collectingPayment',
        GenericStateBuilder.create()
          .withTags('form', 'payment')
          .withMeta({ step: 3, title: 'Payment Information' })
          .withTransition('SUBMIT_PAYMENT', 'processingPayment', ['setPayment'])
          .withTransition('BACK', 'collectingShipping')
          .build()
      )
      .withState('processingPayment',
        GenericStateBuilder.create()
          .withTags('loading', 'payment', 'critical')
          .withDescription('Processing payment with payment gateway')
          .withEntry(['showPaymentLoader', 'disableForm'])
          .withInvoke({
            id: 'paymentProcessor',
            src: 'processPayment',
            onDone: { 
              target: 'orderComplete', 
              actions: ['setPaymentResult', 'createOrder'] 
            },
            onError: { 
              target: 'paymentError', 
              actions: ['setPaymentError'] 
            }
          })
          .withAfter(
            GenericDelayedTransitionsBuilder.create()
              .afterWithActionsAndGuard(60000, ['logPaymentTimeout'], 'hasAttempts', 'retry')
              .after(120000, 'paymentTimeout')
              .build()
          )
          .build()
      )
      .withState('orderComplete',
        GenericStateBuilder.create()
          .asFinalStateWithOutput({
            orderId: 'generated-order-id',
            status: 'completed',
            timestamp: Date.now(),
            total: 'calculated-total'
          })
          .withTags('success', 'final')
          .withDescription('Order completed successfully')
          .withMeta({ step: 4, title: 'Order Confirmation' })
          .build()
      )
      // Error states
      .withState('cartError', createErrorState('Cart validation failed'))
      .withState('shippingError', createErrorState('Shipping validation failed'))
      .withState('paymentError', createErrorState('Payment processing failed'))
      .withState('timeout', createErrorState('Request timeout'))
      .withState('paymentTimeout', createErrorState('Payment timeout'))
      .build()
  )
  .withActions(
    GenericActionsBuilder.create()
      // Cart actions
      .withAssignAction('validateCart', { isValidatingCart: true })
      .withAssignAction('setValidatedCart', ({ cart }) => ({ 
        cart: cart.map(item => ({ ...item, validated: true })) 
      }))
      .withAssignAction('setCartError', ({ error }) => ({ error }))
      
      // Shipping actions
      .withAssignAction('setShipping', ({ shippingAddress }) => ({ shippingAddress }))
      .withAssignAction('setShippingError', ({ error }) => ({ error }))
      
      // Payment actions
      .withAssignAction('setPayment', ({ paymentMethod }) => ({ paymentMethod }))
      .withAssignAction('setPaymentResult', ({ result }) => ({ paymentResult: result }))
      .withAssignAction('setPaymentError', ({ error }) => ({ error }))
      
      // UI actions
      .withAction('showLoader', () => console.log('Showing loader'))
      .withAction('hideLoader', () => console.log('Hiding loader'))
      .withAction('showPaymentLoader', () => console.log('Showing payment loader'))
      .withAction('disableForm', () => console.log('Disabling form'))
      
      // Business logic actions
      .withSendAction('createOrder', { type: 'CREATE_ORDER' })
      .withAction('logTimeout', () => console.log('Operation timed out'))
      .withAction('logPaymentTimeout', () => console.log('Payment timed out'))
      
      .build()
  )
  .withGuards(
    GenericGuardsBuilder.create()
      .withGuard('hasValidShipping', ({ context }) => 
        context.shippingAddress && context.shippingAddress.isValid
      )
      .withGuard('hasAttempts', ({ context }) => 
        (context.paymentAttempts || 0) < 3
      )
      .build()
  )
  .withActors(
    GenericActorsBuilder.create()
      .withActor('validateCartItems', 'cartValidationService')
      .withActor('validateShippingAddress', 'addressValidationService')
      .withActor('processPayment', 'paymentService')
      .build()
  )
  .withDelays(
    GenericDelaysBuilder.create()
      .withDelay('SHORT', 1000)
      .withDelay('MEDIUM', 5000)
      .withDelay('LONG', 30000)
      .build()
  )
  .build();

// Helper function for error states
function createErrorState(message: string) {
  return GenericStateBuilder.create()
    .withTags('error', 'recoverable')
    .withDescription(message)
    .withMeta({ errorType: 'recoverable' })
    .withTransition('RETRY', 'idle', ['clearError'])
    .withTransition('CANCEL', 'cancelled')
    .build();
}
```

### React Integration with TypeScript

```typescript
import { useMachine } from '@xstate/react';
import { checkoutMachine } from './machines/checkout';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CheckoutComponentProps {
  initialCart: CartItem[];
}

function CheckoutComponent({ initialCart }: CheckoutComponentProps) {
  const [state, send] = useMachine(checkoutMachine, {
    input: { cart: initialCart }
  });

  const isLoading = state.hasTag('loading');
  const isError = state.hasTag('error');
  const currentStep = state.meta?.step || 1;

  return (
    <div className="checkout-container">
      {/* Progress indicator */}
      <div className="progress-bar">
        <div className="progress" style={{ width: `${(currentStep / 4) * 100}%` }} />
      </div>

      {/* Step title */}
      <h2>{state.meta?.title || 'Checkout'}</h2>

      {/* Loading indicator */}
      {isLoading && (
        <div className="loading-overlay">
          <div className="spinner" />
          <p>{state.description}</p>
        </div>
      )}

      {/* Error handling */}
      {isError && (
        <div className="error-container">
          <p className="error-message">{state.context.error}</p>
          {state.can({ type: 'RETRY' }) && (
            <button onClick={() => send({ type: 'RETRY' })}>
              Try Again
            </button>
          )}
          <button onClick={() => send({ type: 'CANCEL' })}>
            Cancel Order
          </button>
        </div>
      )}

      {/* State-specific content */}
      {state.matches('idle') && (
        <CartReview 
          cart={state.context.cart}
          onStartCheckout={() => send({ type: 'START_CHECKOUT' })}
        />
      )}

      {state.matches('collectingShipping') && (
        <ShippingForm
          onSubmit={(address) => send({ 
            type: 'SUBMIT_SHIPPING', 
            shippingAddress: address 
          })}
          onBack={() => send({ type: 'BACK' })}
        />
      )}

      {state.matches('collectingPayment') && (
        <PaymentForm
          total={state.context.orderTotal}
          onSubmit={(payment) => send({ 
            type: 'SUBMIT_PAYMENT', 
            paymentMethod: payment 
          })}
          onBack={() => send({ type: 'BACK' })}
        />
      )}

      {state.matches('orderComplete') && (
        <OrderConfirmation
          orderId={state.output?.orderId}
          total={state.output?.total}
          timestamp={state.output?.timestamp}
        />
      )}

      {/* Debug info in development */}
      {process.env.NODE_ENV === 'development' && (
        <div className="debug-panel">
          <h4>Debug Info</h4>
          <p>State: {JSON.stringify(state.value)}</p>
          <p>Tags: {Array.from(state.tags).join(', ')}</p>
          <p>Can events: {
            ['START_CHECKOUT', 'SUBMIT_SHIPPING', 'SUBMIT_PAYMENT', 'RETRY', 'CANCEL']
              .filter(event => state.can({ type: event }))
              .join(', ')
          }</p>
        </div>
      )}
    </div>
  );
}
```

## 🛠️ Development

### Development Scripts

```bash
# Development with hot reload
npm run dev                    # Build library in watch mode
npm run example:dev            # Start example app (port 3001)

# Building
npm run build                  # Build library (CJS, ESM, UMD)
npm run example:build          # Build example app

# Testing
npm test                       # Run tests in watch mode
npm run test:ci               # Run tests with coverage
npm run type-check            # TypeScript type checking
npm run lint                  # ESLint checking
```

### Project Structure

```
xstate-builders-gk/
├── src/
│   ├── lib/                  # Library entry point
│   │   └── index.ts
│   ├── xstate-builders/      # Builder implementations  
│   │   ├── MachineBuilder.ts
│   │   ├── StateBuilder.ts
│   │   ├── ActionsBuilder.ts
│   │   ├── GuardsBuilder.ts
│   │   ├── ActorsBuilder.ts
│   │   ├── DelaysBuilder.ts
│   │   ├── DelayedTransitionsBuilder.ts
│   │   ├── InvokeBuilder.ts
│   │   ├── StatesBuilder.ts
│   │   └── ...
│   └── __tests__/           # Test files (425+ tests)
├── examples/                # Example React app
│   ├── src/
│   │   └── App.tsx         # Live examples
│   └── package.json        # References parent via file:..
├── dist/                    # Built library files
│   ├── index.js            # CommonJS
│   ├── index.esm.js        # ES Modules
│   ├── index.umd.js        # UMD
│   └── index.d.ts          # TypeScript definitions
└── package.json            # Main package configuration
```

### Builder Classes Reference

| Builder | Purpose | Key Methods |
|---------|---------|-------------|
| `GenericMachineBuilder` | Complete state machines | `withId()`, `withStates()`, `withActions()`, `withGuards()`, `withActors()` |
| `GenericStateBuilder` | Individual states | `withTag()`, `withTags()`, `withMeta()`, `withAfter()`, `withAlways()`, `withInvoke()` |
| `GenericStatesBuilder` | State collections | `withState()`, `build()` |
| `GenericActionsBuilder` | Actions | `withAssignAction()`, `withSendAction()`, `withSpawnChildAction()`, `withAction()` |
| `GenericGuardsBuilder` | Guards | `withGuard()`, `withGuards()` |
| `GenericActorsBuilder` | Actors | `withActor()`, `withActors()` |
| `GenericDelaysBuilder` | Delays | `withDelay()`, `withDelays()` |
| `GenericDelayedTransitionsBuilder` | Time-based transitions | `after()`, `afterWithActions()`, `afterWithGuard()`, `afterWithActionsAndGuard()` |
| `GenericInvokeBuilder` | Actor invocations | `withSrc()`, `withOnDone()`, `withOnError()`, `withInput()` |

## 📦 Multi-Format Distribution

The library is distributed in multiple formats for maximum compatibility:

- **CommonJS** (`dist/index.js`): For Node.js and older bundlers
- **ES Modules** (`dist/index.esm.js`): For modern bundlers and browsers  
- **UMD** (`dist/index.umd.js`): For direct browser usage
- **TypeScript** (`dist/index.d.ts`): Complete type definitions

## 🎯 Why Use XState Builders?

### Before (Raw XState):
```typescript
const machine = createMachine({
  id: 'complex',
  initial: 'idle',
  context: { count: 0, error: null },
  states: {
    idle: {
      tags: ['ready'],
      meta: { color: 'blue' },
      on: {
        START: {
          target: 'loading',
          actions: ['setLoading']
        }
      }
    },
    loading: {
      tags: ['busy', 'visible'],
      entry: ['startLoader'],
      exit: ['stopLoader'],
      invoke: {
        id: 'dataFetcher',
        src: 'fetchData',
        onDone: {
          target: 'success',
          actions: ['setData']
        },
        onError: {
          target: 'error',
          actions: ['setError']
        }
      },
      after: {
        5000: {
          target: 'timeout',
          actions: ['logTimeout']
        }
      },
      always: [
        {
          target: 'error',
          guard: 'hasError'
        }
      ]
    },
    success: {
      type: 'final',
      output: { status: 'completed' }
    },
    error: {
      tags: ['error'],
      on: {
        RETRY: 'idle'
      }
    },
    timeout: {
      tags: ['error', 'timeout'],
      on: {
        RETRY: 'idle'
      }
    }
  }
}, {
  actions: {
    setLoading: assign({ loading: true }),
    setData: assign({ data: ({ event }) => event.output }),
    setError: assign({ error: ({ event }) => event.error }),
    startLoader: () => console.log('Loading...'),
    stopLoader: () => console.log('Stopped loading'),
    logTimeout: () => console.log('Timeout occurred')
  },
  guards: {
    hasError: ({ context }) => context.error !== null
  },
  actors: {
    fetchData: 'fetchDataService'
  }
});
```

### After (XState Builders):
```typescript
const machine = GenericMachineBuilder.create()
  .withId('complex')
  .withInitial('idle')
  .withContext({ count: 0, error: null })
  .withStates(
    GenericStatesBuilder.create()
      .withState('idle', 
        GenericStateBuilder.create()
          .withTag('ready')
          .withMeta({ color: 'blue' })
          .withTransition('START', 'loading', ['setLoading'])
          .build()
      )
      .withState('loading',
        GenericStateBuilder.create()
          .withTags('busy', 'visible')
          .withEntry(['startLoader'])
          .withExit(['stopLoader'])
          .withInvoke({
            id: 'dataFetcher',
            src: 'fetchData',
            onDone: { target: 'success', actions: ['setData'] },
            onError: { target: 'error', actions: ['setError'] }
          })
          .withAfter(
            GenericDelayedTransitionsBuilder.create()
              .afterWithActions(5000, ['logTimeout'], 'timeout')
              .build()
          )
          .withAlways('error', 'hasError')
          .build()
      )
      .withState('success',
        GenericStateBuilder.create()
          .asFinalStateWithOutput({ status: 'completed' })
          .build()
      )
      .withState('error',
        GenericStateBuilder.create()
          .withTag('error')
          .withTransition('RETRY', 'idle')
          .build()
      )
      .withState('timeout',
        GenericStateBuilder.create()
          .withTags('error', 'timeout')
          .withTransition('RETRY', 'idle')
          .build()
      )
      .build()
  )
  .withActions(
    GenericActionsBuilder.create()
      .withAssignAction('setLoading', { loading: true })
      .withAssignAction('setData', ({ event }) => ({ data: event.output }))
      .withAssignAction('setError', ({ event }) => ({ error: event.error }))
      .withAction('startLoader', () => console.log('Loading...'))
      .withAction('stopLoader', () => console.log('Stopped loading'))
      .withAction('logTimeout', () => console.log('Timeout occurred'))
      .build()
  )
  .withGuards(
    GenericGuardsBuilder.create()
      .withGuard('hasError', ({ context }) => context.error !== null)
      .build()
  )
  .withActors(
    GenericActorsBuilder.create()
      .withActor('fetchData', 'fetchDataService')
      .build()
  )
  .build();
```

### Benefits:

- 🔧 **More Readable**: Self-documenting, fluent API
- 🎯 **Type Safe**: Catch errors at compile time
- 📦 **Reusable**: Share builder configurations
- 🧩 **Composable**: Mix and match builders
- 🛡️ **Reliable**: Comprehensive test coverage (425+ tests)
- 🚀 **Modern**: Built for XState v5 with all latest features
- 🎭 **Actor Ready**: Full support for XState v5 actor model

## 📊 Test Coverage

The library maintains high test coverage across all builders:

```
Test Suites: 16 passed
Tests:       425 passed
Coverage:    79% branches, 55% statements
Time:        ~1.2s
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Add tests for your changes
4. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
5. Push to the branch (`git push origin feature/AmazingFeature`)
6. Open a Pull Request

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [npm Package](https://www.npmjs.com/package/xstate-builders-gk)
- [XState Documentation](https://xstate.js.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Examples (Live Demo)](./examples/)
- [GitHub Repository](https://github.com/germankuber/xstate_builder)

---

Built with ❤️ for the XState community by [German Kuber](https://github.com/germankuber)