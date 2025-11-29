import { Component, Router } from "impeller";
import { CodeExample, FeatureCard, Hero, ThemeToggle } from "../components";

interface HomeProps {
  router?: Router;
}

export class Home extends Component<HomeProps> {
  render() {
    return (
      <div className="min-h-screen bg-white dark:bg-black">
        <ThemeToggle />
        <Hero />

        <main className="max-w-3xl mx-auto px-6 pb-16">
          {/* Features - Show value first */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FeatureCard
                title="Class-Based Components"
                description="Build components using ES6 classes with inheritance, encapsulation, and method definitions."
              />
              <FeatureCard
                title="Component-Level Updates"
                description="Only components that change re-render, maintaining efficient performance through object-oriented state management."
              />
              <FeatureCard
                title="Built-in Router"
                description="Client-side routing with route parameters and query string support. Navigate seamlessly between pages."
              />
              <FeatureCard
                title="Global State Management"
                description="Manage application state with a simple Store pattern. Subscribe components to state changes."
              />
              <FeatureCard
                title="Local State Management"
                description="Component-local state with business logic separation. Uses the same StateSchema + LocalState pattern as global state."
              />
              <FeatureCard
                title="TypeScript Support"
                description="Full TypeScript support with type-safe components, props, and state management."
              />
              <FeatureCard
                title="Lightweight"
                description="Minimal footprint. No heavy dependencies. Perfect for projects that need performance."
              />
            </div>
          </section>

          {/* Object-Oriented - Core philosophy */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Object-Oriented by Design</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              Impeller embraces object-oriented programming principles. Every component is a class that extends
              <code className="bg-gray-100 dark:bg-gray-900 dark:border dark:border-gray-800 px-1.5 py-0.5 rounded text-sm font-mono mx-1 text-gray-900 dark:text-gray-100">Component</code> or
              <code className="bg-gray-100 dark:bg-gray-900 dark:border dark:border-gray-800 px-1.5 py-0.5 rounded text-sm font-mono mx-1 text-gray-900 dark:text-gray-100">BaseComponent</code>.
              This approach provides clear inheritance hierarchies, encapsulation, and polymorphism.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              Components manage their own state through instance properties and methods. The framework's
              architecture encourages composition over configuration, making your code more maintainable and
              easier to reason about.
            </p>
          </section>

          {/* Installation - How to get started */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Installation</h2>
            <CodeExample
              title="Terminal"
              code={"npm install impeller"}
            />
          </section>

          {/* Basic Usage - Quick start example */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Basic Usage</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              Create components with local state management. Business logic is separated from components using the same pattern as global state.
            </p>
            <div className="space-y-4">
              <CodeExample
                title="stores/counterStore.ts"
                code={"import { BaseComponent, StateSchema, LocalState } from \"impeller\";\n\n" +
                  "export class CounterSchema extends StateSchema {\n  count: number = 0;\n}\n\n" +
                  "export class CounterState extends LocalState<CounterSchema> {\n" +
                  "  constructor(component: BaseComponent) {\n    super(CounterSchema, component);\n  }\n\n" +
                  "  increment(): void {\n    this.state.setState({\n      count: this.state.count + 1\n    });\n  }\n\n" +
                  "  decrement(): void {\n    this.state.setState({\n      count: this.state.count - 1\n    });\n  }\n}"}
              />
              <CodeExample
                title="Counter.tsx"
                code={"import { Component } from \"impeller\";\nimport { CounterState } from \"./stores/counterStore\";\n\n" +
                  "export class Counter extends Component<{}, CounterState> {\n" +
                  "  constructor() {\n    super({}, CounterState);\n  }\n\n" +
                  "  render() {\n    const state = this.store.getState();\n    return (\n      <div>\n        <p>Count: {state.count}</p>\n" +
                  "        <button onclick={() => this.store.increment()}>Increment</button>\n" +
                  "        <button onclick={() => this.store.decrement()}>Decrement</button>\n" +
                  "      </div>\n    );\n  }\n}"}
              />
            </div>
          </section>

          {/* Router - Advanced feature */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Router</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              Set up client-side routing with route parameters and query string support.
            </p>
            <CodeExample
              title="main.tsx"
              code={"import { Router } from \"impeller\";\nimport { Home, About } from \"./pages\";\n\n" +
                "const router = new Router({\n  routes: {\n    \"/\": Home,\n    \"/about\": About,\n    \"/users/:id\": User,\n  },\n  container: document.getElementById(\"app\")!,\n  notFound: NotFound,\n});\n\n" +
                "router.start();"}
            />
          </section>
        </main>
      </div>
    );
  }
}
