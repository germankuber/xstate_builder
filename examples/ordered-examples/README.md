# XState Builders - Ordered Examples

This directory contains well-organized examples demonstrating how to use the XState Builders API with proper type safety and no anonymous types.

## Guidelines

All examples follow these strict rules:
1. **NO anonymous types** - Always use builders for all configurations
2. **NO string literals** - Always use enums for type safety
3. **Proper TypeScript typing** - Full type safety throughout

## Examples

### 01-basic-toggle.ts
Simple toggle machine demonstrating basic state transitions using only builders and enums.

### 02-with-actions.ts
Machine with actions showing how to use the ActionsBuilder with proper enum-based action names.

### 03-with-guards.ts
Machine with guards demonstrating the GuardsBuilder with enum-based guard names.

### 04-complete-machine.ts
Complete machine combining actions, guards, and multiple states with full builder usage.

### 05-delayed-transitions.ts
Machine with delayed (after) transitions using the DelayedTransitionsBuilder.

### 06-with-metadata.ts
Machine demonstrating metadata configuration using the MetaBuilder.

### 07-with-output.ts
Final states with output configuration using the OutputBuilder.

### 08-with-tags.ts
Machine demonstrating state tags using the StateBuilder's tag functionality.

### 09-complex-application.ts
Real-world complex application machine combining all features: actions, guards, delays, metadata, and proper state management.

## Key Features Demonstrated

- ✅ Full builder pattern usage
- ✅ Enum-based type safety
- ✅ No anonymous objects or string literals
- ✅ Professional TypeScript typing
- ✅ Scalable architecture patterns
- ✅ Real-world use cases

Each example builds upon the previous ones, showing progressively more complex scenarios while maintaining clean, type-safe code.
