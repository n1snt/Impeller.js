import { VNode } from "../createElement.js";
import { mount, patch } from "../render.js";
import { deepEqual } from "../utils.js";

// Base component class with shared functionality
export abstract class BaseComponent<P = {}> {
  props: P;
  protected element: HTMLElement | null = null; // Track our DOM element
  private mounted: boolean = false;
  private previousVNode: VNode | null = null; // Track previous VNode for diffing

  constructor(props: P = {} as P) {
    this.props = props;
  }

  // Update this component's DOM using fine-grained patching
  update() {
    if (!this.element || !this.element.parentNode) return;

    const newVNode = this.render();

    // If we have a previous VNode, patch the DOM
    if (this.previousVNode !== null) {
      patch(this.element, this.previousVNode, newVNode);
    } else {
      // First update: need to replace (shouldn't happen, but safety check)
      const parent = this.element.parentNode;
      const nextSibling = this.element.nextSibling;

      const tempContainer = document.createElement("div");
      mount(newVNode, tempContainer);
      const newElement = tempContainer.firstChild as HTMLElement;

      parent?.removeChild(this.element);
      if (nextSibling) {
        parent?.insertBefore(newElement, nextSibling);
      } else {
        parent?.appendChild(newElement);
      }
      this.element = newElement;
    }

    // Store the new VNode for next update
    this.previousVNode = newVNode;
  }

  // Update props and trigger re-render if props changed (deep equality check)
  updateProps(newProps: P) {
    if (!deepEqual(this.props, newProps)) {
      this.props = newProps;
      this.update();
    }
  }

  // Lifecycle hooks (optional, can be overridden)
  onMount(): void {
    // Override in subclass if needed
  }

  onUnmount(): void {
    // Override in subclass if needed
  }

  // Internal method to mark component as mounted
  _markMounted(element: HTMLElement, initialVNode?: VNode) {
    this.element = element;
    if (!this.mounted) {
      this.mounted = true;
      // Store initial VNode for future diffing
      this.previousVNode = initialVNode || this.render();
      this.onMount();
    }
  }

  // Subclasses must implement this
  render(): any {
    throw new Error("Component must implement render()");
  }
}

