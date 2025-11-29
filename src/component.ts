import { mount } from "./render.js";

// Generic Component class
export class Component<P = {}, S = {}> {
  props: P;
  state: S;
  protected element: HTMLElement | null = null; // Track our DOM element
  private mounted: boolean = false;

  constructor(props: P = {} as P) {
    this.props = props;
    this.state = {} as S;
  }

  // Merge next state into current state and trigger re-render
  setState(next: Partial<S>) {
    this.state = { ...this.state, ...next };
    this.update(); // Update only this component
  }

  // Update this component's DOM
  update() {
    if (!this.element || !this.element.parentNode) return;

    const newVNode = this.render();
    const parent = this.element.parentNode;
    const nextSibling = this.element.nextSibling;

    // Remove old element
    parent.removeChild(this.element);

    // Create temporary container for new DOM
    const tempContainer = document.createElement("div");
    mount(newVNode, tempContainer);

    // Get the new element (first child of temp container)
    const newElement = tempContainer.firstChild as HTMLElement;

    // Insert new element at the same position
    if (nextSibling) {
      parent.insertBefore(newElement, nextSibling);
    } else {
      parent.appendChild(newElement);
    }

    this.element = newElement;
  }

  // Lifecycle hooks (optional, can be overridden)
  onMount(): void {
    // Override in subclass if needed
  }

  onUnmount(): void {
    // Override in subclass if needed
  }

  // Internal method to mark component as mounted
  _markMounted(element: HTMLElement) {
    this.element = element;
    if (!this.mounted) {
      this.mounted = true;
      this.onMount();
    }
  }

  // Subclasses must implement this
  render(): any {
    throw new Error("Component must implement render()");
  }
}
