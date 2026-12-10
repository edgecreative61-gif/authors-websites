"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";

const MeadowScene = dynamic(() => import("./MeadowScene"), { ssr: false, loading: () => null });

class Boundary extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  render() {
    return this.state.bad ? <div className="absolute inset-0 grid place-items-center text-7xl" aria-hidden="true">☁️ ⭐ 🌳</div> : this.props.children;
  }
}

export default function MeadowStage() {
  return (
    <div className="absolute inset-0" data-cursor>
      <Boundary>
        <MeadowScene />
      </Boundary>
    </div>
  );
}
