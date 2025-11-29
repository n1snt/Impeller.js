import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Link } from '../src/Link';
import { Router } from '../src/router';
import { Component } from '../src/component';
import { createElement } from '../src/createElement';
import { render } from '../src/index';

describe('Link', () => {
  let container: HTMLElement;
  let router: Router;
  let mockNavigate: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);

    mockNavigate = vi.fn();
    router = {
      navigate: mockNavigate,
    } as any;
  });

  it('should render as an anchor element', () => {
    const link = new Link({
      to: '/about',
      router,
      children: 'About',
    });
    render(link, container);

    const anchor = container.querySelector('a');
    expect(anchor).toBeTruthy();
    expect(anchor?.textContent).toBe('About');
    expect(anchor?.getAttribute('href')).toBe('/about');
  });

  it('should prevent default navigation and use router.navigate', () => {
    const link = new Link({
      to: '/about',
      router,
      children: 'About',
    });
    render(link, container);

    const anchor = container.querySelector('a') as HTMLElement;
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    const preventDefaultSpy = vi.spyOn(clickEvent, 'preventDefault');

    (anchor as any).onclick(clickEvent);

    expect(preventDefaultSpy).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith('/about');
  });

  it('should pass className prop', () => {
    const link = new Link({
      to: '/about',
      router,
      className: 'nav-link active',
      children: 'About',
    });
    render(link, container);

    const anchor = container.querySelector('a');
    expect(anchor?.className).toBe('nav-link active');
  });

  it('should pass additional props to anchor element', () => {
    const link = new Link({
      to: '/about',
      router,
      id: 'about-link',
      'data-testid': 'link',
      children: 'About',
    });
    render(link, container);

    const anchor = container.querySelector('a') as HTMLElement;
    expect(anchor?.id).toBe('about-link');
    expect(anchor?.getAttribute('data-testid')).toBe('link');
  });

  it('should handle children as array', () => {
    const link = new Link({
      to: '/about',
      router,
      children: [
        createElement('span', null, 'Go to '),
        createElement('strong', null, 'About'),
      ],
    });
    render(link, container);

    const anchor = container.querySelector('a');
    expect(anchor?.querySelector('span')?.textContent).toBe('Go to ');
    expect(anchor?.querySelector('strong')?.textContent).toBe('About');
  });

  it('should handle single child element', () => {
    const link = new Link({
      to: '/about',
      router,
      children: createElement('span', null, 'About Page'),
    });
    render(link, container);

    const anchor = container.querySelector('a');
    expect(anchor?.querySelector('span')?.textContent).toBe('About Page');
  });

  it('should handle text children', () => {
    const link = new Link({
      to: '/about',
      router,
      children: 'Simple Text',
    });
    render(link, container);

    const anchor = container.querySelector('a');
    expect(anchor?.textContent).toBe('Simple Text');
  });

  it('should handle undefined children', () => {
    const link = new Link({
      to: '/about',
      router,
    });
    render(link, container);

    const anchor = container.querySelector('a');
    expect(anchor?.textContent).toBe('');
  });

  it('should update when props change', () => {
    const link = new Link({
      to: '/about',
      router,
      children: 'About',
    });
    render(link, container);

    const anchor = container.querySelector('a');
    expect(anchor?.getAttribute('href')).toBe('/about');

    // Update props
    link.props = {
      to: '/contact',
      router,
      children: 'Contact',
    };
    link.update();

    expect(anchor?.getAttribute('href')).toBe('/contact');
    expect(anchor?.textContent).toBe('Contact');
  });

  it('should not navigate if router is not provided', () => {
    const link = new Link({
      to: '/about',
      router: null as any,
      children: 'About',
    });
    render(link, container);

    const anchor = container.querySelector('a') as HTMLElement;
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true });

    // Should not throw
    expect(() => {
      (anchor as any).onclick(clickEvent);
    }).not.toThrow();

    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
