import { Component } from "impeller";

export class Hero extends Component {
  render() {
    return (
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
              Impeller
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl mb-4 text-primary-100 font-light">
              A lightweight, component-based JavaScript framework
            </p>
            <p className="text-lg md:text-xl mb-8 text-primary-200 max-w-3xl mx-auto">
              Build modern web applications with a minimal footprint.
              Component-level updates, built-in routing, and global state management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors shadow-lg"
              >
                View on GitHub
              </a>
              <a
                href="#features"
                className="bg-primary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-400 transition-colors shadow-lg"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
