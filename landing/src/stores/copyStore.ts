import { BaseComponent, LocalState, StateSchema } from "impeller";

/**
 * Copy State Schema - defines the shape of state for copy functionality
 */
export class CopyStateSchema extends StateSchema {
  copied: boolean = false;
  copyTimeout: number | null = null;
}

/**
 * Copy State with actions - business logic separated from components
 */
export class CopyState extends LocalState<CopyStateSchema> {
  constructor(component: BaseComponent) {
    super(CopyStateSchema, component);
  }

  /**
   * Copy text to clipboard and update state
   */
  async copyToClipboard(text: string, timeoutMs: number = 1000): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      await this.setCopied(timeoutMs);
    } catch (err) {
      console.error('Failed to copy code:', err);
      throw err;
    }
  }

  /**
   * Set copied state to true and schedule reset
   */
  private async setCopied(timeoutMs: number = 1000): Promise<void> {
    // Clear existing timeout if any
    if (this.state.copyTimeout !== null) {
      clearTimeout(this.state.copyTimeout);
    }

    // Set copied to true
    this.state.setState({
      copied: true,
    });

    // Schedule reset
    const timeout = window.setTimeout(() => {
      this.state.setState({
        copied: false,
        copyTimeout: null,
      });
    }, timeoutMs);

    this.state.setState({
      copyTimeout: timeout,
    });
  }

  /**
   * Reset copied state immediately
   */
  resetCopied(): void {
    if (this.state.copyTimeout !== null) {
      clearTimeout(this.state.copyTimeout);
    }
    this.state.setState({
      copied: false,
      copyTimeout: null,
    });
  }
}
