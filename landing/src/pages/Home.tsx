import { Component } from "impeller";
import { Router } from "impeller";
import { Header, Hero, FeatureCard, CodeExample } from "../components";

interface HomeProps {
  router?: Router;
}

export class Home extends Component<HomeProps> {
  render() {
    return (
      <div className="min-h-screen">
        <Header router={this.props.router} />
        <Hero />

        {/* Features Section */}
        <section id="features" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Powerful Features
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Everything you need to build modern web applications
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <FeatureCard
                title="Component-Based"
                description="Build reusable components with JSX/TSX syntax. Create stateful and stateless components with ease."
                icon="⚛️"
              />
              <FeatureCard
                title="Component-Level Updates"
                description="Only the components that change will re-render. Efficient updates without full page refreshes."
                icon="⚡"
              />
              <FeatureCard
                title="Built-in Router"
                description="Client-side routing with route parameters and query string support. Navigate seamlessly between pages."
                icon="🧭"
              />
              <FeatureCard
                title="Global State Management"
                description="Manage application state with a simple Store pattern. Subscribe components to state changes."
                icon="🗄️"
              />
              <FeatureCard
                title="TypeScript Support"
                description="Full TypeScript support with type-safe components, props, and state management."
                icon="📘"
              />
              <FeatureCard
                title="Lightweight"
                description="Minimal footprint. No heavy dependencies. Perfect for projects that need performance."
                icon="🚀"
              />
            </div>
          </div>
        </section>

        {/* Code Examples Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Simple & Intuitive
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Write components the way you're used to
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Stateful Component</h3>
                <CodeExample
                  title="Counter.tsx"
                  code={"import { Component } from \"impeller\";\n\n" +
                    "interface CounterState {\n  count: number;\n}\n\n" +
                    "export class Counter extends Component<{}, CounterState> {\n" +
                    "  constructor() {\n    super();\n    this.state = { count: 0 };\n  }\n\n" +
                    "  increment = () => {\n    this.setState({ count: this.state.count + 1 });\n  };\n\n" +
                    "  render() {\n    return (\n      <div>\n        <p>Count: {this.state.count}</p>\n" +
                    "        <button onclick={this.increment}>\n          Increment\n        </button>\n" +
                    "      </div>\n    );\n  }\n}"}
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Router Setup</h3>
                <CodeExample
                  title="main.tsx"
                  code={`import { Router } from "impeller";
import { Home, About } from "./pages";

const router = new Router({
  routes: {
    "/": Home,
    "/about": About,
    "/users/:id": User,
  },
  container: document.getElementById("app")!,
  notFound: NotFound,
});

router.start();`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Getting Started Section */}
        <section className="py-20 bg-primary-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get Started Today
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Install Impeller and start building your next application
            </p>
            <CodeExample
              title="Terminal"
              code={`npm install impeller`}
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-lg mb-4">Built with Impeller</p>
              <p className="text-sm">
                © 2024 Impeller. A lightweight JavaScript framework.
              </p>
            </div>
          </div>
        </footer>
      </div>
    );
  }
}
