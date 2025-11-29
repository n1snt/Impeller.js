import { Component, Link, Router } from "impeller";

interface AboutProps {
    router: Router;
}

export class About extends Component<AboutProps> {
    render() {
        return (
            <div>
                <h1>About Page</h1>
                <p>This is the about page demonstrating the router.</p>
                <nav>
                    <Link router={this.props.router} to="/">Home</Link>
                </nav>
            </div>
        );
    }
}
