import { Component } from "./component";

// Type for a VDOM node
export type VNode<P = any> =
  | string
  | number
  | {
      type: string | (new (props: P) => Component<P>);
      props: P;
      children: VNode[];
    };

// createElement function
export function createElement<P = any>(
  type: string | (new (props: P) => Component<P>),
  props?: P,
  ...children: VNode[]
): VNode<P> {
  return { type, props: props || ({} as P), children };
}
