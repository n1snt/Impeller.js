import { Component } from "impeller";

interface CodeExampleProps {
  title: string;
  code: string;
  language?: string;
}

export class CodeExample extends Component<CodeExampleProps> {
  render() {
    return (
      <div className="bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded overflow-hidden">
        <div className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-4 py-2">
          <span className="text-gray-600 dark:text-gray-400 text-sm">{this.props.title}</span>
        </div>
        <pre className="p-4 overflow-x-auto bg-white dark:bg-black">
          <code className="text-gray-900 dark:text-gray-100 text-sm font-mono leading-relaxed">{this.props.code}</code>
        </pre>
      </div>
    );
  }
}
