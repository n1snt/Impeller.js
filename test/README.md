# Test Suite for Small Framework

This directory contains comprehensive test cases for the Small framework.

## Running Tests

```bash
# Run tests in watch mode
npm test

# Run tests once
npm run test:run

# Run tests with coverage
npm run test:coverage
```

## Test Structure

- `createElement.test.ts` - Tests for the virtual DOM creation function
- `render.test.ts` - Tests for mounting and patching virtual DOM nodes
- `component.test.ts` - Tests for the Component class and lifecycle
- `store.test.ts` - Tests for the global state Store
- `router.test.ts` - Tests for the Router and routing functionality
- `link.test.ts` - Tests for the Link navigation component
- `index.test.ts` - Tests for the main render function

## Test Coverage

The test suite covers:
- ✅ Virtual DOM creation and manipulation
- ✅ Component lifecycle and state management
- ✅ DOM mounting and patching
- ✅ Router with route parameters and query strings
- ✅ Global state store with observer pattern
- ✅ Link component for navigation
- ✅ Edge cases and error handling
