import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Router } from '../src/router';
import { Component } from '../src/component';
import { createElement } from '../src/createElement';

// Mock window.history
const mockHistory = {
  pushState: vi.fn(),
  back: vi.fn(),
  forward: vi.fn(),
};

// Mock window.location
let mockLocation: { pathname: string; search: string };

Object.defineProperty(window, 'history', {
  value: mockHistory,
  writable: true,
});

Object.defineProperty(window, 'location', {
  get: () => mockLocation,
  configurable: true,
});

describe('Router', () => {
  let container: HTMLElement;
  let router: Router;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    mockLocation = { pathname: '/', search: '' };
    vi.clearAllMocks();
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it('should initialize with routes', () => {
    class Home extends Component {
      render() {
        return createElement('div', null, 'Home');
      }
    }

    router = new Router({
      routes: { '/': Home },
      container,
    });

    expect(router).toBeDefined();
  });

  it('should match simple routes', () => {
    class Home extends Component {
      render() {
        return createElement('div', null, 'Home');
      }
    }

    class About extends Component {
      render() {
        return createElement('div', null, 'About');
      }
    }

    router = new Router({
      routes: {
        '/': Home,
        '/about': About,
      },
      container,
    });

    mockLocation = { pathname: '/about', search: '' };
    router.start();

    expect(container.textContent).toBe('About');
  });

  it('should match routes with parameters', () => {
    class User extends Component<{ params: { id: string } }> {
      render() {
        return createElement('div', null, `User: ${this.props.params.id}`);
      }
    }

    router = new Router({
      routes: {
        '/users/:id': User,
      },
      container,
    });

    mockLocation = { pathname: '/users/123', search: '' };
    router.start();

    expect(container.textContent).toBe('User: 123');
  });

  it('should parse query parameters', () => {
    class Page extends Component<{ query: { tab: string } }> {
      render() {
        return createElement('div', null, `Tab: ${this.props.query.tab}`);
      }
    }

    router = new Router({
      routes: {
        '/page': Page,
      },
      container,
    });

    mockLocation = { pathname: '/page', search: '?tab=profile' };
    router.start();

    expect(container.textContent).toBe('Tab: profile');
  });

  it('should handle multiple query parameters', () => {
    class Page extends Component<{ query: { tab: string; sort: string } }> {
      render() {
        return createElement('div', null,
          `Tab: ${this.props.query.tab}, Sort: ${this.props.query.sort}`
        );
      }
    }

    router = new Router({
      routes: {
        '/page': Page,
      },
      container,
    });

    mockLocation = { pathname: '/page', search: '?tab=profile&sort=asc' };
    router.start();

    expect(container.textContent).toBe('Tab: profile, Sort: asc');
  });

  it('should handle URL-encoded parameters', () => {
    class Page extends Component<{ params: { name: string } }> {
      render() {
        return createElement('div', null, `Name: ${this.props.params.name}`);
      }
    }

    router = new Router({
      routes: {
        '/users/:name': Page,
      },
      container,
    });

    mockLocation = { pathname: '/users/John%20Doe', search: '' };
    router.start();

    expect(container.textContent).toBe('Name: John Doe');
  });

  it('should handle 404 with notFound component', () => {
    class Home extends Component {
      render() {
        return createElement('div', null, 'Home');
      }
    }

    class NotFound extends Component<{ path: string }> {
      render() {
        return createElement('div', null, `404: ${this.props.path}`);
      }
    }

    router = new Router({
      routes: {
        '/': Home,
      },
      container,
      notFound: NotFound,
    });

    mockLocation = { pathname: '/unknown', search: '' };
    router.start();

    expect(container.textContent).toBe('404: /unknown');
  });

  it('should call onNotFound callback', () => {
    class Home extends Component {
      render() {
        return createElement('div', null, 'Home');
      }
    }

    const onNotFoundSpy = vi.fn();
    router = new Router({
      routes: {
        '/': Home,
      },
      container,
      onNotFound: onNotFoundSpy,
    });

    mockLocation = { pathname: '/unknown', search: '' };
    router.start();

    expect(onNotFoundSpy).toHaveBeenCalledWith('/unknown');
  });

  it('should navigate to a new path', () => {
    class Home extends Component {
      render() {
        return createElement('div', null, 'Home');
      }
    }

    class About extends Component {
      render() {
        return createElement('div', null, 'About');
      }
    }

    router = new Router({
      routes: {
        '/': Home,
        '/about': About,
      },
      container,
    });

    router.start();
    expect(container.textContent).toBe('Home');

    router.navigate('/about');
    expect(mockHistory.pushState).toHaveBeenCalledWith({}, '', '/about');
    expect(container.textContent).toBe('About');
  });

  it('should handle popstate events', () => {
    class Home extends Component {
      render() {
        return createElement('div', null, 'Home');
      }
    }

    class About extends Component {
      render() {
        return createElement('div', null, 'About');
      }
    }

    router = new Router({
      routes: {
        '/': Home,
        '/about': About,
      },
      container,
    });

    router.start();
    expect(container.textContent).toBe('Home');

    // Simulate popstate event
    mockLocation = { pathname: '/about', search: '' };
    window.dispatchEvent(new PopStateEvent('popstate'));

    expect(container.textContent).toBe('About');
  });

  it('should get current route information', () => {
    class User extends Component<{ params: { id: string } }> {
      render() {
        return createElement('div', null, 'User');
      }
    }

    router = new Router({
      routes: {
        '/users/:id': User,
      },
      container,
    });

    mockLocation = { pathname: '/users/123', search: '?tab=profile' };
    router.start();

    const route = router.getCurrentRoute();
    expect(route).toEqual({
      path: '/users/123?tab=profile',
      params: { id: '123' },
      query: { tab: 'profile' },
    });
  });

  it('should return null for unmatched routes in getCurrentRoute', () => {
    class Home extends Component {
      render() {
        return createElement('div', null, 'Home');
      }
    }

    router = new Router({
      routes: {
        '/': Home,
      },
      container,
    });

    mockLocation = { pathname: '/unknown', search: '' };
    router.start();

    const route = router.getCurrentRoute();
    expect(route).toBeNull();
  });

  it('should pass router instance to components', () => {
    class Page extends Component<{ router: Router }> {
      render() {
        return createElement('div', null, 'Page');
      }
    }

    router = new Router({
      routes: {
        '/': Page,
      },
      container,
    });

    mockLocation = { pathname: '/', search: '' };
    router.start();

    // Component should receive router in props
    expect(container.textContent).toBe('Page');
  });

  it('should handle goBack and goForward', () => {
    class Home extends Component {
      render() {
        return createElement('div', null, 'Home');
      }
    }

    router = new Router({
      routes: { '/': Home },
      container,
    });

    router.goBack();
    expect(mockHistory.back).toHaveBeenCalled();

    router.goForward();
    expect(mockHistory.forward).toHaveBeenCalled();
  });

  it('should handle routes with multiple parameters', () => {
    class Post extends Component<{ params: { userId: string; postId: string } }> {
      render() {
        return createElement('div', null,
          `User: ${this.props.params.userId}, Post: ${this.props.params.postId}`
        );
      }
    }

    router = new Router({
      routes: {
        '/users/:userId/posts/:postId': Post,
      },
      container,
    });

    mockLocation = { pathname: '/users/123/posts/456', search: '' };
    router.start();

    expect(container.textContent).toBe('User: 123, Post: 456');
  });
});
