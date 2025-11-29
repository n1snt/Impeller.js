import { Component, createElement } from "../index.js";
import { Router } from "./router.js";

export interface LinkProps {
  to: string;
  router: Router;
  className?: string;
  children?: any;
  [key: string]: any;
}

export class Link extends Component<LinkProps> {
  handleClick = (e: Event) => {
    e.preventDefault();
    if (this.props.router) {
      this.props.router.navigate(this.props.to);
    }
  };

  render() {
    const { to, router, className, children, ...restProps } = this.props;

    // Normalize children: if array, spread it; if single value, pass it; if undefined, pass nothing
    const normalizedChildren = children === undefined
      ? []
      : Array.isArray(children)
        ? children
        : [children];

    return createElement(
      "a",
      { href: to, onclick: this.handleClick, className, ...restProps },
      ...normalizedChildren
    );
  }
}
