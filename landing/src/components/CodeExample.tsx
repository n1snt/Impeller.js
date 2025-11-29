import { Component } from "impeller";
import Prism from "prismjs";
// Use a theme that works well in both light and dark modes
// We'll override colors with CSS to match the site's theme
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-typescript";
import "prismjs/themes/prism.css";

interface CodeExampleProps {
  title: string;
  code: string;
  language?: string;
}

export class CodeExample extends Component<CodeExampleProps> {
  onMount() {
    this.highlightCode();
  }

  update() {
    super.update();
    // Use setTimeout to ensure DOM is updated before highlighting
    setTimeout(() => this.highlightCode(), 0);
  }

  private highlightCode() {
    if (!this.element) return;

    const codeElement = this.element.querySelector('code');
    if (codeElement) {
      const language = this.detectLanguage();
      codeElement.className = `language-${language} text-sm font-mono leading-relaxed`;

      // Use Prism.highlight() to get the highlighted HTML directly
      const highlighted = Prism.highlight(this.props.code, Prism.languages[language] || Prism.languages.typescript, language);
      codeElement.innerHTML = highlighted;
    }
  }

  private detectLanguage(): string {
    if (this.props.language) {
      return this.props.language;
    }

    // Detect from file extension in title
    const title = this.props.title.toLowerCase();
    if (title.endsWith('.tsx') || title.includes('tsx')) {
      return 'tsx';
    }
    if (title.endsWith('.ts') || title.includes('typescript')) {
      return 'typescript';
    }
    if (title.endsWith('.jsx') || title.includes('jsx')) {
      return 'jsx';
    }
    if (title.endsWith('.js') || title.includes('javascript')) {
      return 'javascript';
    }
    if (title.endsWith('.json')) {
      return 'json';
    }
    if (title.endsWith('.css')) {
      return 'css';
    }
    if (title.endsWith('.html')) {
      return 'html';
    }

    // Default to typescript for code examples
    return 'typescript';
  }

  render() {
    const language = this.detectLanguage();
    return (
      <div className="bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded overflow-hidden">
        <div className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-4 py-2">
          <span className="text-gray-600 dark:text-gray-400 text-sm">{this.props.title}</span>
        </div>
        <pre className="p-4 overflow-x-auto bg-white dark:bg-black m-0">
          <code className={`language-${language} text-sm font-mono leading-relaxed`}></code>
        </pre>
      </div>
    );
  }
}
