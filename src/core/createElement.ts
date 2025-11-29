import type { BaseComponent } from "./component/index.js";

// Type for a VDOM node
export type VNode<P = any> =
  | string
  | number
  | boolean
  | null
  | undefined
  | {
      type: string | (new (props: P) => BaseComponent<P>);
      props: P;
      children: VNode[];
    };

// createElement function
export function createElement<P = any>(
  type: string | (new (props: P) => BaseComponent<P>),
  props?: P,
  ...children: (VNode<P> | boolean | null | undefined)[]
): VNode<P> {
  // Filter out falsy values (null, undefined, false, true) - React pattern
  const filteredChildren = children.filter(
    (child): child is VNode<P> => child != null && child !== false && child !== true
  );
  return { type, props: props || ({} as P), children: filteredChildren };
}
