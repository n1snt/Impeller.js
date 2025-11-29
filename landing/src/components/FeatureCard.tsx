import { Component } from "impeller";

interface FeatureCardProps {
  title: string;
  description: string;
}

export class FeatureCard extends Component<FeatureCardProps> {
  render() {
    return (
      <div className="bg-gray-50 dark:bg-black dark:border-gray-800 border border-gray-200 dark:border-gray-800 rounded p-4">
        <h3 className="text-lg font-medium mb-2 text-gray-900 dark:text-gray-100">{this.props.title}</h3>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">{this.props.description}</p>
      </div>
    );
  }
}
