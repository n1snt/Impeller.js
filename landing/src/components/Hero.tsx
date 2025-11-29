import { Component } from "impeller";

export class Hero extends Component {
  render() {
    return (
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl font-semibold mb-3 text-gray-900 dark:text-gray-100">
            Impeller
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            A lightweight, object-oriented JavaScript framework
          </p>
        </div>
      </section>
    );
  }
}
