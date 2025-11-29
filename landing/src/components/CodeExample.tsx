import { Component } from "impeller";

interface CodeExampleProps {
  title: string;
  code: string;
  language?: string;
}

export class CodeExample extends Component<CodeExampleProps> {
  render() {
    return (
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-xl">
        <div className="bg-gray-800 px-4 py-2 flex items-center">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="ml-4 text-gray-400 text-sm">{this.props.title}</span>
        </div>
        <pre className="p-4 overflow-x-auto">
          <code className="text-gray-100 text-sm font-mono">{this.props.code}</code>
        </pre>
      </div>
    );
  }
}
