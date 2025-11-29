import { Component } from "impeller";
import { Link, Router } from "impeller";

interface HeaderProps {
  router?: Router;
}

export class Header extends Component<HeaderProps> {
  render() {
    const { router } = this.props;
    return (
      <header className="py-6">
        <nav className="max-w-3xl mx-auto px-6">
          <div className="flex justify-between items-center">
            <div>
              {router ? (
                <Link router={router} to="/" className="text-lg font-medium text-gray-900">
                  Impeller
                </Link>
              ) : (
                <a href="/" className="text-lg font-medium text-gray-900">
                  Impeller
                </a>
              )}
            </div>
            <div className="flex space-x-4 text-sm">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900"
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
