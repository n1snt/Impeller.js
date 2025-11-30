import { Component } from "impeller";
import Prism from "prismjs";
import { CopyState } from "../stores/copyStore";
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

export class CodeExample extends Component<CodeExampleProps, CopyState> {
  constructor(props: CodeExampleProps = {} as CodeExampleProps) {
    super(props, CopyState);
  }

  onMount() {
    this.highlightCode();
  }

  onUnmount() {
    // Clean up timeout if component is unmounted
    this.store.resetCopied();
  }

  update() {
    super.update();
    this.highlightCode();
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
    const state = this.store.getState();

    return (
      <div className="bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded overflow-hidden">
        <div className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-4 py-2 flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400 text-sm">{this.props.title}</span>
          <button
            onclick={() => this.store.copyToClipboard(this.props.code, 2000)}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded transition-colors duration-200"
            title="Copy code"
          >
            {state.copied ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Copied!</span>
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                </svg>
                <span>Copy</span>
              </span>
            )}
          </button>
        </div>
        <pre className="p-4 overflow-x-auto bg-gray-50 dark:bg-black m-0">
          <code className={`language-${language} text-sm font-mono leading-relaxed`}></code>
        </pre>
      </div>
    );
  }
}
