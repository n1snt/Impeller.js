import { Component } from "impeller";

interface CodeExampleProps {
  title: string;
  code: string;
  language?: string;
}

export class CodeExample extends Component<CodeExampleProps> {
  render() {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded overflow-hidden">
        <div className="bg-white border-b border-gray-200 px-4 py-2">
          <span className="text-gray-600 text-sm">{this.props.title}</span>
        </div>
        <pre className="p-4 overflow-x-auto bg-white">
          <code className="text-gray-900 text-sm font-mono leading-relaxed">{this.props.code}</code>
        </pre>
      </div>
    );
  }
}
