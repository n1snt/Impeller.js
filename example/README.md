# Impeller Framework Example

This example demonstrates the Impeller framework with component-level updates and global state management.

## Project Structure

```
example/
├── src/
│   ├── components/          # React components
│   │   ├── Counter.tsx      # Component with local state
│   │   ├── GlobalCounter.tsx # Component using global store
│   │   ├── StaticComponent.tsx # Static component (never updates)
│   │   └── index.ts         # Component exports
│   ├── stores/              # Global state stores
│   │   └── appStore.ts      # Application store
│   ├── App.tsx              # Root App component
│   └── main.tsx             # Application entry point
├── index.html               # HTML entry point
├── package.json             # Dependencies
└── vite.config.ts           # Vite configuration
```

## Features Demonstrated

- **Component-Level Updates**: Only the component that changes re-renders
- **Local State**: Components can manage their own state with `setState()`
- **Global State**: Components can subscribe to stores for shared state
- **Lifecycle Hooks**: `onMount()` and `onUnmount()`

## Running the Example

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run start
# or
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Components

### Counter
A component with local state that demonstrates component-level updates. Only this component re-renders when its state changes.

### GlobalCounter
A component that subscribes to the global store. Updates when the store state changes.

### StaticComponent
A static component that never updates, demonstrating that unchanged components remain untouched.

## Store Usage

```tsx
import { Store } from "impeller";

// Create a store
const store = new Store({ count: 0 });

// Subscribe in component
onMount() {
  store.subscribe(this);
}

// Unsubscribe on unmount
onUnmount() {
  store.unsubscribe(this);
}

// Update store
store.setState({ count: 5 });
```
