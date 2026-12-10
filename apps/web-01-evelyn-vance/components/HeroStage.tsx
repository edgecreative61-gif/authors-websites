"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import Pic from "./Pic";
import { books } from "@/lib/data";

const StudyScene = dynamic(() => import("./StudyScene"), { ssr: false, loading: () => <div className="h-full w-full" /> });

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  render() {
    return this.state.bad ? this.props.fallback : this.props.children;
  }
}

/** The WebGL study stage, with a plain book row if WebGL is unavailable. */
export default function HeroStage() {
  return (
    <Boundary
      fallback={
        <div className="grid h-full grid-cols-4 items-center gap-3 p-4">
          {books.map((b) => (
            <Pic key={b.slug} src={b.image} alt={b.title} fallback={b.title} className="book-cover w-full" />
          ))}
        </div>
      }
    >
      <StudyScene />
    </Boundary>
  );
}
