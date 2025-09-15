import React from 'react';
import Fallback2D from './Fallback2D';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class WebGLErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    console.warn('WebGL Error Boundary caught error:', error);
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('WebGL Error Boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      console.log('WebGL Error Boundary: Rendering 2D fallback due to error');
      return <Fallback2D />;
    }

    return this.props.children;
  }
}