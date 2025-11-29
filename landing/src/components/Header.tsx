import { Component } from "impeller";
import { Link, Router } from "impeller";

interface HeaderProps {
  router?: Router;
}

export class Header extends Component<HeaderProps> {
  render() {
    const { router } = this.props;
    return (
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              {router ? (
                <Link router={router} to="/" className="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors">
                  Impeller
                </Link>
              ) : (
                <a href="/" className="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors">
                  Impeller
                </a>
              )}
            </div>
            <div className="hidden md:flex space-x-8">
              {router ? (
                <Link router={router} to="/" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                  Home
                </Link>
              ) : (
                <a href="/" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                  Home
                </a>
              )}
              <a
                href="#features"
                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
              >
                Features
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
              >
                GitHub
              </a>
            </div>
          </div>
        </nav>
      </header>
    );
  }
}
