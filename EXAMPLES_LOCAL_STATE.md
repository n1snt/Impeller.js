# Local State Management Examples - Store Pattern

## Pattern: LocalState + LocalStore (Mirrors Global Store)

This approach mirrors the global store pattern exactly - State class + Store class with actions, but scoped to a component.

---

## Approach 1: Component with `useLocalStore()` method

### Implementation

```typescript
// src/store/localStore.ts (new file)
import { BaseComponent } from "../core/component/index.js";

type LocalStoreType<T extends LocalState> = {
  notify(): void;
};

export abstract class LocalState {
  protected store?: LocalStoreType<this>;

  setStore(store: LocalStoreType<this>): void {
    this.store = store;
  }

  setState(updates: Partial<this>): void {
    Object.assign(this, updates);
    this.store?.notify();
  }
}

export class LocalStore<T extends LocalState> {
  protected state: T;
  private component: BaseComponent;

  constructor(StateClass: new () => T, component: BaseComponent) {
    this.component = component;
    this.state = new StateClass();
    this.state.setStore(this);
  }

  getState(): T {
    return this.state;
  }

  notify(): void {
    this.component.update();
  }
}
```

### Usage Example 1: Simple Counter

```typescript
// stores/counterStore.ts
import { LocalState, LocalStore } from "impeller";

export class CounterState extends LocalState {
    count: number = 0;
}

export class CounterStore extends LocalStore<CounterState> {
    constructor(component: BaseComponent) {
        super(CounterState, component);
    }

    // Actions - business logic separated from components
    increment(): void {
        this.state.setState({
            count: this.state.count + 1
        });
    }

    decrement(): void {
        this.state.setState({
            count: this.state.count - 1
        });
    }

    incrementBy(amount: number): void {
        this.state.setState({
            count: this.state.count + amount
        });
    }

    reset(): void {
        this.state.setState({ count: 0 });
    }
}

// Component
import { Component } from "impeller";
import { CounterStore } from "../stores/counterStore";

export class Counter extends Component<{}, CounterState> {
    private store: CounterStore;

    constructor() {
        super();
        this.store = this.useLocalStore(CounterStore);
    }

    render() {
        const state = this.store.getState();
        return (
            <div style="border: 2px solid blue; padding: 10px; margin: 10px;">
                <h3>Counter (Local State)</h3>
                <p>Count: {state.count}</p>
                <button onclick={() => this.store.increment()}>Increment</button>
                <button onclick={() => this.store.decrement()}>Decrement</button>
                <button onclick={() => this.store.incrementBy(5)}>+5</button>
                <button onclick={() => this.store.reset()}>Reset</button>
            </div>
        );
    }
}
```

---

## Approach 2: Component with `registerLocalStore()` method

### Implementation

```typescript
// Component class extension
export class Component<P = {}, S = {}> extends BaseComponent<P> {
  state: S;
  private localStore?: LocalStore<S>;

  constructor(props: P = {} as P) {
    super(props);
    this.state = {} as S;
  }

  registerLocalStore<T extends LocalState>(
    StoreClass: new (component: BaseComponent) => LocalStore<T>
  ): LocalStore<T> {
    this.localStore = new StoreClass(this) as LocalStore<T>;
    // Sync initial state
    this.state = this.localStore.getState() as S;
    return this.localStore as LocalStore<T>;
  }

  setState(next: Partial<S>) {
    // If using local store, delegate to it
    if (this.localStore) {
      const storeState = this.localStore.getState();
      storeState.setState(next as Partial<typeof storeState>);
      this.state = storeState as S;
    } else {
      // Fallback to direct state update
      this.state = { ...this.state, ...next };
      this.update();
    }
  }
}
```

### Usage Example 2: Form with Validation

```typescript
// stores/formStore.ts
import { LocalState, LocalStore, BaseComponent } from "impeller";

export class FormState extends LocalState {
    name: string = "";
    email: string = "";
    errors: { name?: string; email?: string } = {};
    isSubmitting: boolean = false;
}

export class FormStore extends LocalStore<FormState> {
    constructor(component: BaseComponent) {
        super(FormState, component);
    }

    setName(name: string): void {
        this.state.setState({ name });
        this.validateName(name);
    }

    setEmail(email: string): void {
        this.state.setState({ email });
        this.validateEmail(email);
    }

    private validateName(name: string): void {
        const errors = { ...this.state.errors };
        if (name.length < 3) {
            errors.name = "Name must be at least 3 characters";
        } else {
            delete errors.name;
        }
        this.state.setState({ errors });
    }

    private validateEmail(email: string): void {
        const errors = { ...this.state.errors };
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.email = "Invalid email format";
        } else {
            delete errors.email;
        }
        this.state.setState({ errors });
    }

    async submit(): Promise<void> {
        if (Object.keys(this.state.errors).length > 0) {
            return;
        }

        this.state.setState({ isSubmitting: true });

        try {
            await fetch("/api/submit", {
                method: "POST",
                body: JSON.stringify({
                    name: this.state.name,
                    email: this.state.email
                })
            });
        } catch (error) {
            // Error handling
        } finally {
            this.state.setState({ isSubmitting: false });
        }
    }

    reset(): void {
        this.state.setState({
            name: "",
            email: "",
            errors: {},
            isSubmitting: false
        });
    }
}

// Component
import { Component } from "impeller";
import { FormStore, FormState } from "../stores/formStore";

export class ContactForm extends Component<{}, FormState> {
    private store: FormStore;

    constructor() {
        super();
        this.store = this.registerLocalStore(FormStore);
    }

    render() {
        // Can use this.state directly (synced with store)
        return (
            <form onsubmit={(e) => { e.preventDefault(); this.store.submit(); }}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={this.state.name}
                        oninput={(e) => this.store.setName(e.target.value)}
                    />
                    {this.state.errors.name && (
                        <span style="color: red;">{this.state.errors.name}</span>
                    )}
                </div>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={this.state.email}
                        oninput={(e) => this.store.setEmail(e.target.value)}
                    />
                    {this.state.errors.email && (
                        <span style="color: red;">{this.state.errors.email}</span>
                    )}
                </div>
                <button type="submit" disabled={this.state.isSubmitting}>
                    {this.state.isSubmitting ? "Submitting..." : "Submit"}
                </button>
                <button type="button" onclick={() => this.store.reset()}>
                    Reset
                </button>
            </form>
        );
    }
}
```

---

## Approach 3: Direct store property with auto-sync

### Implementation

```typescript
// Component class extension
export class Component<P = {}, S = {}> extends BaseComponent<P> {
  state: S;
  private localStore?: LocalStore<S>;

  constructor(props: P = {} as P) {
    super(props);
    this.state = {} as S;
  }

  // Override setState to sync with local store if present
  setState(next: Partial<S>) {
    if (this.localStore) {
      const storeState = this.localStore.getState();
      storeState.setState(next as Partial<typeof storeState>);
      this.state = storeState as S;
    } else {
      this.state = { ...this.state, ...next };
      this.update();
    }
  }

  // Getter that syncs state from store
  getState(): S {
    if (this.localStore) {
      this.state = this.localStore.getState() as S;
    }
    return this.state;
  }
}
```

### Usage Example 3: Todo List

```typescript
// stores/todoStore.ts
import { LocalState, LocalStore, BaseComponent } from "impeller";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

export class TodoState extends LocalState {
    todos: Todo[] = [];
    filter: "all" | "active" | "completed" = "all";
    newTodoText: string = "";
}

export class TodoStore extends LocalStore<TodoState> {
    constructor(component: BaseComponent) {
        super(TodoState, component);
    }

    addTodo(text: string): void {
        if (!text.trim()) return;

        const newTodo: Todo = {
            id: Date.now(),
            text: text.trim(),
            completed: false
        };

        this.state.setState({
            todos: [...this.state.todos, newTodo],
            newTodoText: ""
        });
    }

    toggleTodo(id: number): void {
        this.state.setState({
            todos: this.state.todos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        });
    }

    deleteTodo(id: number): void {
        this.state.setState({
            todos: this.state.todos.filter(todo => todo.id !== id)
        });
    }

    setFilter(filter: "all" | "active" | "completed"): void {
        this.state.setState({ filter });
    }

    setNewTodoText(text: string): void {
        this.state.setState({ newTodoText: text });
    }

    clearCompleted(): void {
        this.state.setState({
            todos: this.state.todos.filter(todo => !todo.completed)
        });
    }
}

// Component
import { Component } from "impeller";
import { TodoStore, TodoState } from "../stores/todoStore";

export class TodoList extends Component<{}, TodoState> {
    private store: TodoStore;

    constructor() {
        super();
        this.store = new TodoStore(this);
        // Sync initial state
        this.state = this.store.getState();
    }

    render() {
        // Use this.state directly - it's synced with store
        const filteredTodos = this.state.todos.filter(todo => {
            if (this.state.filter === "active") return !todo.completed;
            if (this.state.filter === "completed") return todo.completed;
            return true;
        });

        return (
            <div>
                <h2>Todo List</h2>
                <div>
                    <input
                        type="text"
                        value={this.state.newTodoText}
                        oninput={(e) => this.store.setNewTodoText(e.target.value)}
                        onkeypress={(e) => {
                            if (e.key === "Enter") {
                                this.store.addTodo(this.state.newTodoText);
                            }
                        }}
                        placeholder="Add a todo..."
                    />
                    <button onclick={() => this.store.addTodo(this.state.newTodoText)}>
                        Add
                    </button>
                </div>
                <div>
                    <button onclick={() => this.store.setFilter("all")}>All</button>
                    <button onclick={() => this.store.setFilter("active")}>Active</button>
                    <button onclick={() => this.store.setFilter("completed")}>Completed</button>
                </div>
                <ul>
                    {filteredTodos.map(todo => (
                        <li key={todo.id}>
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onchange={() => this.store.toggleTodo(todo.id)}
                            />
                            <span style={todo.completed ? "text-decoration: line-through;" : ""}>
                                {todo.text}
                            </span>
                            <button onclick={() => this.store.deleteTodo(todo.id)}>Delete</button>
                        </li>
                    ))}
                </ul>
                <button onclick={() => this.store.clearCompleted()}>
                    Clear Completed
                </button>
            </div>
        );
    }
}
```

---

## Comparison: Global vs Local Store Pattern

### Global Store (Existing)
```typescript
// State class
export class AppStoreState extends State {
    globalCount: number = 0;
}

// Store class
export class AppStore extends Store<AppStoreState> {
    constructor() {
        super(AppStoreState);
    }

    increment(): void {
        this.state.setState({ globalCount: this.state.globalCount + 1 });
    }
}

// Usage
const appStore = new AppStore();
appStore.subscribe(component);
const state = appStore.getState();
appStore.increment();
```

### Local Store (Proposed)
```typescript
// State class
export class CounterState extends LocalState {
    count: number = 0;
}

// Store class
export class CounterStore extends LocalStore<CounterState> {
    constructor(component: BaseComponent) {
        super(CounterState, component);
    }

    increment(): void {
        this.state.setState({ count: this.state.count + 1 });
    }
}

// Usage
export class Counter extends Component<{}, CounterState> {
    private store = this.registerLocalStore(CounterStore);

    render() {
        return <div>{this.state.count}</div>; // this.state synced with store
    }
}
```

---

## Benefits

1. **Consistent Pattern**: Local and global state follow identical patterns
2. **Business Logic Separation**: All logic in Store classes, not components
3. **Type Safety**: Full TypeScript support with state classes
4. **Component API Preserved**: Still use `Component<{}, StateType>` and `this.state`
5. **Testability**: Store logic can be tested independently
6. **Reusability**: Same store pattern for both local and global state

---

## Recommendation

I recommend **Approach 2** (`registerLocalStore()`) because:
- Clean API: `this.registerLocalStore(StoreClass)`
- Automatic state syncing: `this.state` stays in sync with store
- Explicit registration: Clear when a component uses local store
- Flexible: Can still use direct state if needed

Which approach do you prefer?
