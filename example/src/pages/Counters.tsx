import { Component, createElement } from "small";
import { Link } from "small";
import { Router } from "small";
import { Counter, GlobalCounter, StaticComponent } from "../components";

interface CountersProps {
    router: Router;
}

export class Counters extends Component<CountersProps> {
    render() {
        return (
            <div>
                <h1>Counters Demo</h1>
                <p>Demonstrating component-level updates and global state management</p>
                <nav>
                    <Link router={this.props.router} to="/">Home</Link> |{" "}
                    <Link router={this.props.router} to="/about">About</Link>
                </nav>
                <div style="margin-top: 20px;">
                    <Counter />
                    <GlobalCounter />
                    <StaticComponent />
                </div>
            </div>
        );
    }
}
