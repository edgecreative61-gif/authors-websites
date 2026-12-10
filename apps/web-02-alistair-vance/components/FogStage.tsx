"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";

const FogScene = dynamic(() => import("./FogScene"), { ssr: false, loading: () => null });

class Boundary extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  render() {
    return this.state.bad ? <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#2a0b0b,#090a0d_70%)]" /> : this.props.children;
  }
}

/** Fixed full-bleed fog and embers behind the page. Falls back to a plain gradient without WebGL. */
export default function FogStage() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-0">
      <Boundary>
        <FogScene />
      </Boundary>
    </div>
  );
}
