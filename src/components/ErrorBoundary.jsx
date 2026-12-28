import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Portfolio boundary recovered from error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 rounded-2xl bg-[#0b0824] border border-indigo-500/30 text-center space-y-3 my-4">
          <div className="text-sm font-semibold text-white">
            Module recovered safely
          </div>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-xs font-semibold"
          >
            Reload Module
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
