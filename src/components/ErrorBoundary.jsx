import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(err, info) {
    console.error('ErrorBoundary caught', err, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6">
          <h2 className="text-xl font-bold">Something went wrong</h2>
          <pre className="whitespace-pre-wrap mt-2">{String(this.state.error)}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}
