"use client";

import { useState } from "react";
import HeadlinePreview from "./components/HeadlinePreview";
import ControlPanel from "./components/ControlPanel";
import { HeadlineState } from "./types";

export default function App() {
  const [headlineState, setHeadlineState] = useState<HeadlineState>({
    text: "Your Amazing Headline",
    fontSize: 48,
    fontFamily: "Inter",
    fontWeight: "700",
    gradientEnabled: false,
    solidColor: "#000000",
    gradientDirection: "to right",
    gradientStartColor: "#3b82f6",
    gradientEndColor: "#8b5cf6",
  });

  const updateState = (updates: Partial<HeadlineState>) => {
    setHeadlineState((prev) => ({ ...prev, ...updates }));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col lg:flex-row lg:h-screen">
        {/* Preview Canvas - Full width on mobile, 70% on desktop */}
        <div className="flex-1 lg:flex-[0.7] flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 min-h-[50vh] lg:min-h-0 p-4">
          <HeadlinePreview {...headlineState} />
        </div>

        {/* Control Panel - Full width on mobile, 30% on desktop */}
        <div className="flex-1 lg:flex-[0.3] bg-card lg:border-l border-border overflow-y-auto">
          <ControlPanel state={headlineState} onUpdate={updateState} />
        </div>
      </div>
    </div>
  );
}
