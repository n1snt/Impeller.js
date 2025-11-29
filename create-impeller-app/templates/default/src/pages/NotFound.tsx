import { Component, Link, Router } from "impeller";

interface NotFoundProps {
    router: Router;
    path: string;
}

export class NotFound extends Component<NotFoundProps> {
    render() {
        return (
            <div>
                <h1>404 - Page Not Found</h1>
                <p>The page "{this.props.path}" could not be found.</p>
                <nav>
                    <Link router={this.props.router} to="/">Go Home</Link>
                </nav>
            </div>
        );
    }
}
