import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  failed: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = { failed: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  public override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Visitor experience failed to render.", error, info.componentStack);
  }

  public override render(): ReactNode {
    if (this.state.failed) {
      return (
        <main id="main" className="card">
          <h1>This page could not be shown</h1>
          <p>
            The visitor experience hit an unexpected error. Place lists and saved
            passport progress stay available after a reload if the rest of the
            site is working.
          </p>
          <p>
            <a href="/">Return to the home page</a>
          </p>
        </main>
      );
    }
    return this.props.children;
  }
}
