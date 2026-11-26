"use client";

import { Component, Suspense, lazy, type ReactNode } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  scene: string;
  className?: string;
  fallback?: ReactNode;
}

class SplineErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function SplineScene({ scene, className, fallback }: SplineSceneProps) {
  const defaultFallback = (
    <div className="flex h-full w-full items-center justify-center bg-[#181818] p-6">
      <div className="h-24 w-24 animate-pulse rounded-full border border-[#272727] bg-[#1F1F1F]" />
    </div>
  );

  return (
    <SplineErrorBoundary fallback={fallback ?? defaultFallback}>
      <Suspense fallback={fallback ?? defaultFallback}>
        <Spline scene={scene} className={className} />
      </Suspense>
    </SplineErrorBoundary>
  );
}
