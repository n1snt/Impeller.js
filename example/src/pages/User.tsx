import { Component, createElement } from "small";
import { Link } from "small";
import { Router } from "small";

interface UserProps {
    router: Router;
    params: { id: string };
    query: { [key: string]: string };
}

export class User extends Component<UserProps> {
    render() {
        const { id } = this.props.params;
        const { tab, sort } = this.props.query;

        return (
            <div>
                <h1>User Profile</h1>
                <p>User ID: {id}</p>
                {tab && <p>Tab: {tab}</p>}
                {sort && <p>Sort: {sort}</p>}
                <p>Query params: {JSON.stringify(this.props.query)}</p>
                <nav>
                    <Link router={this.props.router} to="/">Home</Link> |{" "}
                    <Link router={this.props.router} to="/about">About</Link>
                </nav>
                <div style="margin-top: 20px;">
                    <button onclick={() => this.props.router.navigate(`/users/${id}?tab=settings`)}>
                        Go to Settings Tab
                    </button>
                    <button onclick={() => this.props.router.navigate("/")}>
                        Navigate to Home (programmatic)
                    </button>
                </div>
            </div>
        );
    }
}
