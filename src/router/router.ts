import { BaseComponent } from "../core/component/index.js";
import { render } from "../index.js";

export interface RouterConfig {
  routes: { [path: string]: new (props: any) => BaseComponent };
  container: HTMLElement;
  notFound?: new (props: any) => BaseComponent;
  onNotFound?: (path: string) => void;
}

export interface RouteParams {
  [key: string]: string;
}

export interface QueryParams {
  [key: string]: string;
}

interface MatchedRoute {
  component: new (props: any) => BaseComponent;
  params: RouteParams;
  query: QueryParams;
}

export class Router {
  private config: RouterConfig;
  private currentComponent: BaseComponent | null = null;
  private routePatterns: Array<{ pattern: string; regex: RegExp; paramNames: string[] }> = [];

  constructor(config: RouterConfig) {
    this.config = config;
    this.compileRoutes();
  }

  /**
   * Compile route patterns into regex for matching
   */
  private compileRoutes(): void {
    this.routePatterns = Object.keys(this.config.routes).map((pattern) => {
      // Convert route pattern like "/users/:id" to regex
      const paramNames: string[] = [];
      const regexPattern = pattern
        .replace(/\//g, "\\/")
        .replace(/:(\w+)/g, (_, paramName) => {
          paramNames.push(paramName);
          return "([^/]+)";
        });

      return {
        pattern,
        regex: new RegExp(`^${regexPattern}$`),
        paramNames,
      };
    });
  }

  /**
   * Parse query string from URL
   */
  private parseQuery(queryString: string): QueryParams {
    const params: QueryParams = {};
    if (!queryString) return params;

    // Remove leading ? if present (for cases where full query string is passed)
    const cleanQuery = queryString.startsWith('?') ? queryString.substring(1) : queryString;
    const pairs = cleanQuery.split("&");
    for (const pair of pairs) {
      const [key, value] = pair.split("=");
      if (key) {
        params[decodeURIComponent(key)] = decodeURIComponent(value || "");
      }
    }
    return params;
  }

  /**
   * Match a path against route patterns
   */
  private matchRoute(path: string): MatchedRoute | null {
    // Remove query string for matching
    const [pathname, queryString] = path.split("?");
    const query = this.parseQuery(queryString || "");

    // Try to match against each route pattern
    for (const routePattern of this.routePatterns) {
      const match = pathname.match(routePattern.regex);
      if (match) {
        // Extract params from match groups
        const params: RouteParams = {};
        routePattern.paramNames.forEach((name, index) => {
          params[name] = decodeURIComponent(match[index + 1]);
        });

        const ComponentClass = this.config.routes[routePattern.pattern];
        return {
          component: ComponentClass,
          params,
          query,
        };
      }
    }

    return null;
  }

  /**
   * Get current path from window.location
   */
  private getCurrentPath(): string {
    return window.location.pathname + window.location.search;
  }

  /**
   * Render a component into the container
   */
  private renderComponent(component: BaseComponent): void {
    // Clean up previous component if exists
    if (this.currentComponent) {
      this.config.container.innerHTML = "";
    }

    this.currentComponent = component;
    render(component, this.config.container);
  }

  /**
   * Handle route navigation
   */
  private handleRoute(path: string): void {
    const matched = this.matchRoute(path);

    if (matched) {
      // Create component with params and query as props
      const component = new matched.component({
        router: this,
        params: matched.params,
        query: matched.query,
      });
      this.renderComponent(component);
    } else {
      // Handle 404
      if (this.config.onNotFound) {
        this.config.onNotFound(path);
      }

      if (this.config.notFound) {
        const notFoundComponent = new this.config.notFound({
          router: this,
          path,
        });
        this.renderComponent(notFoundComponent);
      } else {
        // If no 404 handler, clear container
        this.config.container.innerHTML = "";
      }
    }
  }

  /**
   * Navigate to a new path
   */
  navigate(path: string): void {
    window.history.pushState({}, "", path);
    this.handleRoute(path);
  }

  /**
   * Go back in history
   */
  goBack(): void {
    window.history.back();
  }

  /**
   * Go forward in history
   */
  goForward(): void {
    window.history.forward();
  }

  /**
   * Start the router and handle initial route
   */
  start(): void {
    // Handle initial route
    this.handleRoute(this.getCurrentPath());

    // Listen to popstate events (browser back/forward)
    window.addEventListener("popstate", () => {
      this.handleRoute(this.getCurrentPath());
    });
  }

  /**
   * Get current route information
   */
  getCurrentRoute(): {
    path: string;
    params: RouteParams;
    query: QueryParams;
  } | null {
    const path = this.getCurrentPath();
    const matched = this.matchRoute(path);
    if (matched) {
      return {
        path,
        params: matched.params,
        query: matched.query,
      };
    }
    return null;
  }
}
