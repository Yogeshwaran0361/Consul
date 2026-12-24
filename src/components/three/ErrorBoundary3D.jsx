import { Component } from 'react';

/**
 * Prevents any WebGL / GPU / GLB error from breaking the rest of the website.
 */
export default class ErrorBoundary3D extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back without throwing unhandled UI errors
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}
