"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface ViewErrorBoundaryProps {
  children: ReactNode;
  viewName: string;
}

interface ViewErrorBoundaryState {
  hasError: boolean;
}

export class ViewErrorBoundary extends Component<
  ViewErrorBoundaryProps,
  ViewErrorBoundaryState
> {
  state: ViewErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ViewErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(
      `No se pudo renderizar la vista "${this.props.viewName}".`,
      error,
      errorInfo,
    );
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <section
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-popover p-6 shadow-sm"
        >
          <h2 className="font-semibold">
            No se pudo mostrar {this.props.viewName}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Ocurrió un error inesperado en esta vista. Puedes intentar cargarla
            de nuevo.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-4"
            onClick={this.handleRetry}
          >
            Reintentar
          </Button>
        </section>
      );
    }

    return this.props.children;
  }
}
