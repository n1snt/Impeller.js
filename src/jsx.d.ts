// JSX type definitions for Impeller framework

// Type definitions matching the Impeller framework
type VNode<P = any> =
    | string
    | number
    | boolean
    | null
    | undefined
    | {
        type: string | (new (props: P) => any);
        props: P;
        children: VNode<P>[];
    };

// Global declaration for createElement - injected by Vite plugin at build time
// Users can also import it explicitly: import { createElement } from "impeller"
declare function createElement<P = any>(
    type: string | (new (props: P) => any),
    props?: P,
    ...children: (VNode<P> | boolean | null | undefined)[]
): VNode<P>;

declare namespace JSX {
    interface IntrinsicElements {
        [elemName: string]: any;
    }

    interface Element {
        type: any;
        props: any;
        children: any[];
    }
}
