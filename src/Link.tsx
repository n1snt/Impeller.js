import { Component, createElement } from "./index";
import { Router } from "./router";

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

    return createElement(
      "a",
      { href: to, onclick: this.handleClick, className, ...restProps },
      ...(Array.isArray(children) ? children : children ? [children] : [])
    );
  }
}
