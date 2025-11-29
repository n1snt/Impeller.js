import { Component, createElement, Link, Router } from "small";

interface HomeProps {
    router: Router;
}

export class Home extends Component<HomeProps> {
    render() {
        return (
            <div>
                <h1>Home Page</h1>
                <p>Welcome to the Small Framework Router!</p>
                <nav>
                    <Link router={this.props.router} to="/about">About</Link> |{" "}
                    <Link router={this.props.router} to="/counters">Counters</Link> |{" "}
                    <Link router={this.props.router} to="/users/123">User 123</Link> |{" "}
                    <Link router={this.props.router} to="/users/456?tab=profile">User 456 (Profile)</Link>
                </nav>
            </div>
        );
    }
}
