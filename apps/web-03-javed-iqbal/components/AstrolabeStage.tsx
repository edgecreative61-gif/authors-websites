"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";

const AstrolabeScene = dynamic(() => import("./AstrolabeScene"), { ssr: false, loading: () => null });

class Boundary extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  render() {
    return this.state.bad ? <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,#14503b,#0a2e22_70%)]" /> : this.props.children;
  }
}

export default function AstrolabeStage() {
  return (
    <div className="absolute inset-0" data-cursor>
      <Boundary>
        <AstrolabeScene />
      </Boundary>
    </div>
  );
}
