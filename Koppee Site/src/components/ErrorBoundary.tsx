import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

/**
 * Top-level fallback so unexpected runtime errors show a graceful recovery UI
 * instead of a blank screen.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("KOPPEE application error:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[100svh] flex-col items-center justify-center bg-[#F8F5F0] px-6 text-center text-[#241A17] dark:bg-[#120D0B] dark:text-[#F5EFE6]">
          <p className="font-serif text-3xl font-semibold tracking-[0.28em]">KOPPEE</p>
          <h1 className="mt-6 font-serif text-4xl font-light italic">
            Something paused the pour.
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed opacity-70">
            An unexpected error occurred while loading this page. Refresh to pick up right where
            you left off.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 rounded-full bg-[#241A17] px-7 py-3.5 text-[11px] font-bold tracking-[0.2em] uppercase text-[#F8F5F0] transition hover:bg-[#5C4033] dark:bg-[#E2C15A] dark:text-[#120D0B] dark:hover:bg-[#F5EFE6]"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
