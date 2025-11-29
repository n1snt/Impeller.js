import { Component } from "impeller";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

export class FeatureCard extends Component<FeatureCardProps> {
  render() {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
        <div className="text-4xl mb-4">{this.props.icon}</div>
        <h3 className="text-xl font-bold mb-3 text-gray-900">{this.props.title}</h3>
        <p className="text-gray-600 leading-relaxed">{this.props.description}</p>
      </div>
    );
  }
}
