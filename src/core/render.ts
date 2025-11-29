import { VNode } from "./createElement.js";

// SVG namespace
const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

// List of SVG element names
const SVG_ELEMENTS = new Set([
  "svg", "path", "circle", "rect", "line", "polyline", "polygon", "ellipse",
  "g", "text", "tspan", "defs", "use", "symbol", "marker", "pattern",
  "linearGradient", "radialGradient", "stop", "clipPath", "mask", "filter",
  "feGaussianBlur", "feColorMatrix", "feOffset", "feBlend", "feComposite",
  "image", "foreignObject"
]);

// SVG-specific attributes that should use setAttribute
const SVG_ATTRIBUTES = new Set([
  "viewBox", "fill", "stroke", "strokeWidth", "strokeLinecap", "strokeLinejoin",
  "d", "x", "y", "width", "height", "cx", "cy", "r", "rx", "ry", "x1", "y1",
  "x2", "y2", "points", "transform", "opacity", "fillOpacity", "strokeOpacity"
]);

/**
 * Check if an element type is an SVG element
 */
function isSVGElement(type: string): boolean {
  return SVG_ELEMENTS.has(type.toLowerCase());
}

/**
 * Check if an attribute name is an SVG attribute
 */
function isSVGAttribute(key: string): boolean {
  return SVG_ATTRIBUTES.has(key) || key.includes("-");
}

/**
 * Patch (update) the DOM based on differences between old and new VNodes
 * @param element - The DOM element to update
 * @param oldVNode - The previous VNode
 * @param newVNode - The new VNode
 */
export function patch(element: Node, oldVNode: VNode, newVNode: VNode): void {
  // Both are primitive values (text nodes)
  if (
    (typeof oldVNode === "string" || typeof oldVNode === "number") &&
    (typeof newVNode === "string" || typeof newVNode === "number")
  ) {
    if (oldVNode !== newVNode) {
      if (element.nodeType === Node.TEXT_NODE) {
        element.textContent = String(newVNode);
      }
    }
    return;
  }

  // Type changed: need to replace
  if (
    typeof oldVNode === "string" ||
    typeof oldVNode === "number" ||
    typeof newVNode === "string" ||
    typeof newVNode === "number"
  ) {
    // Type mismatch - replace the node
    const parent = element.parentNode;
    if (!parent) return;

    const nextSibling = element.nextSibling;
    // Determine if we need SVG container based on newVNode type
    const needsSVG = typeof newVNode === "object" &&
                     newVNode !== null &&
                     typeof (newVNode as any).type === "string" &&
                     isSVGElement((newVNode as any).type);
    const tempContainer = needsSVG
      ? document.createElementNS(SVG_NAMESPACE, "svg")
      : document.createElement("div");
    mount(newVNode, tempContainer as HTMLElement);
    const newElement = tempContainer.firstChild;

    if (newElement) {
      parent.replaceChild(newElement, element);
    }
    return;
  }

  // Both are objects (elements or components)
  const oldObj = oldVNode as { type: any; props: any; children: VNode[] };
  const newObj = newVNode as { type: any; props: any; children: VNode[] };

  // Type changed: replace
  if (oldObj.type !== newObj.type) {
    const parent = element.parentNode;
    if (!parent) return;

    const nextSibling = element.nextSibling;
    // Determine if we need SVG container based on newVNode type
    const needsSVG = typeof newObj.type === "string" && isSVGElement(newObj.type);
    const tempContainer = needsSVG
      ? document.createElementNS(SVG_NAMESPACE, "svg")
      : document.createElement("div");
    mount(newVNode, tempContainer as HTMLElement);
    const newElement = tempContainer.firstChild;

    if (newElement) {
      parent.replaceChild(newElement, element);
    }
    return;
  }

  // Same type - update in place
  // Handle component types
  if (typeof oldObj.type === "function") {
    // Get the component instance from the DOM element
    // We store it during mount (see mount function)
    const componentInstance = (element as any).__componentInstance;

    if (componentInstance) {
      // Component instance exists - update its props
      // Merge children into props (React pattern)
      const propsWithChildren = {
        ...newObj.props,
        children: newObj.children,
      };
      componentInstance.updateProps(propsWithChildren);
    }
    // If no instance exists, the component will be remounted by parent
    return;
  }

  // Handle HTML/SVG elements
  if (typeof oldObj.type === "string" && (element instanceof HTMLElement || element instanceof SVGElement)) {
    const isSVG = isSVGElement(oldObj.type);
    // Update props/attributes
    const oldProps = oldObj.props || {};
    const newProps = newObj.props || {};

    // Remove old props that are no longer present
    for (const key in oldProps) {
      if (!(key in newProps)) {
        // Handle HTML attributes
        if (key.startsWith('data-') || key.startsWith('aria-') || (isSVG && isSVGAttribute(key))) {
          element.removeAttribute(key);
        } else if (key === 'className') {
          if (isSVG) {
            element.setAttribute('class', '');
          } else {
            (element as HTMLElement).className = '';
          }
        } else {
          // For properties, try to set to empty/undefined
          try {
            // @ts-ignore
            element[key] = '';
          } catch {
            // Some properties can't be deleted, ignore
          }
        }
      }
    }

    // Update/add new props
    let propsChanged = false;
    for (const [key, value] of Object.entries(newProps)) {
      // Handle HTML attributes (data-*, aria-*) and SVG attributes using setAttribute
      if (key.startsWith('data-') || key.startsWith('aria-') || (isSVG && isSVGAttribute(key))) {
        const currentValue = element.getAttribute(key);
        const newValue = value == null || value === false ? null : (value === true ? '' : String(value));
        if (currentValue !== newValue) {
          propsChanged = true;
          if (newValue === null) {
            element.removeAttribute(key);
          } else {
            element.setAttribute(key, newValue);
          }
        }
      } else if (key === 'className') {
        const newClassName = String(value || '');
        if (isSVG) {
          const currentClass = element.getAttribute('class') || '';
          if (currentClass !== newClassName) {
            propsChanged = true;
            element.setAttribute('class', newClassName);
          }
        } else {
          if ((element as HTMLElement).className !== newClassName) {
            propsChanged = true;
            (element as HTMLElement).className = newClassName;
          }
        }
      } else {
        // Set as property for standard HTML properties and event handlers
        // @ts-ignore
        if (element[key] !== value) {
          propsChanged = true;
          // @ts-ignore
          element[key] = value;
        }
      }
    }

    // Patch children (filter out falsy values)
    const oldChildren = (oldObj.children || []).filter(
      (child) => child != null && child !== false && child !== true
    );
    const newChildren = (newObj.children || []).filter(
      (child) => child != null && child !== false && child !== true
    );
    const childNodes = Array.from(element.childNodes);

    // Process children: update existing, add new, remove old
    // We need to process removals from the end to avoid index shifting issues
    const minLength = Math.min(oldChildren.length, newChildren.length);

    // Update existing children
    for (let i = 0; i < minLength; i++) {
      if (childNodes[i]) {
        patch(childNodes[i], oldChildren[i], newChildren[i]);
      }
    }

    // Add new children
    for (let i = minLength; i < newChildren.length; i++) {
      // Use appropriate container based on element type
      const isSVG = isSVGElement(oldObj.type);
      const tempContainer = isSVG
        ? document.createElementNS(SVG_NAMESPACE, "svg")
        : document.createElement("div");
      mount(newChildren[i], tempContainer as HTMLElement);
      const newChild = tempContainer.firstChild;
      if (newChild) {
        element.appendChild(newChild);
      }
    }

    // Remove old children (from end to avoid index shifting)
    for (let i = childNodes.length - 1; i >= minLength; i--) {
      if (childNodes[i]) {
        element.removeChild(childNodes[i]);
      }
    }

    return;
  }
}

/**
 * Mount a virtual node (VNode) into a container
 * @param vnode - virtual DOM node
 * @param container - HTML or SVG element to mount into
 */
export function mount(vnode: VNode, container: HTMLElement | SVGElement): void {
  // Guard against undefined/null/false children
  if (vnode == null || vnode === false || vnode === true) {
    return;
  }

  // Handle primitive text nodes
  if (typeof vnode === "string" || typeof vnode === "number") {
    container.appendChild(document.createTextNode(String(vnode)));
    return;
  }

  // Handle class components
  if (typeof vnode.type === "function") {
    // Merge children into props for components (React pattern)
    const propsWithChildren = {
      ...vnode.props,
      children: vnode.children,
    };
    const instance = new vnode.type(propsWithChildren);
    const componentVNode = instance.render();

    // Create temporary container to get the root element
    // Determine if we need SVG container based on component render result
    const needsSVG = typeof componentVNode === "object" &&
                     componentVNode !== null &&
                     typeof (componentVNode as any).type === "string" &&
                     isSVGElement((componentVNode as any).type);
    const tempContainer = needsSVG
      ? document.createElementNS(SVG_NAMESPACE, "svg")
      : document.createElement("div");
    mount(componentVNode, tempContainer as HTMLElement);

    // Get the root element and mark component as mounted
    const rootElement = tempContainer.firstChild as HTMLElement;
    if (rootElement) {
      instance._markMounted(rootElement, componentVNode);
      // Store component instance on the DOM element for prop updates
      (rootElement as any).__componentInstance = instance;
      container.appendChild(rootElement);
    }
    return;
  }

  // Handle HTML/SVG elements
  if (typeof vnode.type === "string") {
    const isSVG = isSVGElement(vnode.type);
    const el = isSVG
      ? document.createElementNS(SVG_NAMESPACE, vnode.type)
      : document.createElement(vnode.type);

    // Assign props / events
    for (const [key, value] of Object.entries(vnode.props || {})) {
      // Handle HTML attributes (data-*, aria-*) and SVG attributes using setAttribute
      if (key.startsWith('data-') || key.startsWith('aria-') || (isSVG && isSVGAttribute(key))) {
        if (value != null && value !== false) {
          el.setAttribute(key, value === true ? '' : String(value));
        }
      } else if (key === 'className') {
        // className handling - use class attribute for SVG, className property for HTML
        if (isSVG) {
          el.setAttribute('class', String(value || ''));
        } else {
          (el as HTMLElement).className = String(value || '');
        }
      } else {
        // Set as property for standard HTML properties and event handlers
        // @ts-ignore
        el[key] = value;
      }
    }

    // Recursively mount children (filter out falsy values)
    vnode.children
      .filter((child) => child != null && child !== false && child !== true)
      .forEach((child) => mount(child, el));
    container.appendChild(el);
    return;
  }

  throw new Error("Invalid VNode type");
}
