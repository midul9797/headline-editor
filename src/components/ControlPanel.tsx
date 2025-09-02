"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { HeadlineState } from "../types";
import { fontFamilies, fontWeights, gradientDirections } from "../utils/const";
import { generateCSS, handleCopyCSS } from "../utils/copyCss";

interface ControlPanelProps {
  state: HeadlineState;
  onUpdate: (updates: Partial<HeadlineState>) => void;
}

export default function ControlPanel({ state, onUpdate }: ControlPanelProps) {
  const [exportStatus, setExportStatus] = useState<"idle" | "copied">("idle");

  const handleCopyCSSFunction = async () => {
    await handleCopyCSS(state, setExportStatus);
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          Control Panel
        </h2>
        <p className="text-sm text-gray-600 mt-1">Customize your headline</p>
      </div>

      <div className="shrink-0 bg-gray-200 h-[1px] w-full" />

      {/* Text Content */}
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6 pb-3">
          <h3 className="font-semibold leading-none tracking-tight text-base sm:text-lg">
            Content
          </h3>
        </div>
        <div className="p-6 pt-0 space-y-3 sm:space-y-4">
          <div>
            <label
              htmlFor="headline-text"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Headline Text
            </label>
            <input
              id="headline-text"
              type="text"
              value={state.text}
              onChange={(e) => onUpdate({ text: e.target.value })}
              placeholder="Enter your headline..."
              className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
            />
          </div>
        </div>
      </div>

      {/* Typography */}
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6 pb-3">
          <h3 className="font-semibold leading-none tracking-tight text-base sm:text-lg">
            Typography
          </h3>
        </div>
        <div className="p-6 pt-0 space-y-3 sm:space-y-4">
          <div>
            <label
              htmlFor="font-size"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Font Size: {state.fontSize}px
            </label>
            <input
              id="font-size"
              type="range"
              min="16"
              max="150"
              value={state.fontSize}
              onChange={(e) =>
                onUpdate({ fontSize: Number.parseInt(e.target.value) })
              }
              className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Font Family
            </label>
            <select
              value={state.fontFamily}
              onChange={(e) => onUpdate({ fontFamily: e.target.value })}
              className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
            >
              {fontFamilies.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Font Weight
            </label>
            <select
              value={state.fontWeight}
              onChange={(e) => onUpdate({ fontWeight: e.target.value })}
              className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
            >
              {fontWeights.map((weight) => (
                <option key={weight.value} value={weight.value}>
                  {weight.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Colors */}
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6 pb-3">
          <h3 className="font-semibold leading-none tracking-tight text-base sm:text-lg">
            Colors
          </h3>
        </div>
        <div className="p-6 pt-0 space-y-3 sm:space-y-4">
          <div className="flex items-center space-x-2">
            <button
              id="gradient-toggle"
              type="button"
              role="switch"
              aria-checked={state.gradientEnabled}
              onClick={() =>
                onUpdate({ gradientEnabled: !state.gradientEnabled })
              }
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                state.gradientEnabled ? "bg-blue-600" : "bg-gray-200"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  state.gradientEnabled ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
            <label
              htmlFor="gradient-toggle"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Enable Gradient
            </label>
          </div>

          {!state.gradientEnabled ? (
            <div>
              <label
                htmlFor="solid-color"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Text Color
              </label>
              <div className="flex items-center space-x-2 mt-1">
                <input
                  id="solid-color"
                  type="color"
                  value={state.solidColor}
                  onChange={(e) => onUpdate({ solidColor: e.target.value })}
                  className="w-12 h-10 p-1 border rounded flex-shrink-0"
                />
                <input
                  type="text"
                  value={state.solidColor}
                  onChange={(e) => onUpdate({ solidColor: e.target.value })}
                  className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 flex-1 min-w-0"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Gradient Direction
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1">
                  {gradientDirections.map(({ value, icon: Icon, label }) => (
                    <button
                      key={value}
                      onClick={() => onUpdate({ gradientDirection: value })}
                      className={`inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-8 px-3 py-1 text-sm flex flex-col items-center p-2 h-auto text-xs ${
                        state.gradientDirection === value
                          ? "bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500"
                          : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus-visible:ring-blue-500"
                      }`}
                    >
                      <Icon className="w-3 h-3 sm:w-4 sm:h-4 mb-1" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="gradient-start"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Start Color
                </label>
                <div className="flex items-center space-x-2 mt-1">
                  <input
                    id="gradient-start"
                    type="color"
                    value={state.gradientStartColor}
                    onChange={(e) =>
                      onUpdate({ gradientStartColor: e.target.value })
                    }
                    className="w-12 h-10 p-1 border rounded flex-shrink-0"
                  />
                  <input
                    type="text"
                    value={state.gradientStartColor}
                    onChange={(e) =>
                      onUpdate({ gradientStartColor: e.target.value })
                    }
                    className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 flex-1 min-w-0"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="gradient-end"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  End Color
                </label>
                <div className="flex items-center space-x-2 mt-1">
                  <input
                    id="gradient-end"
                    type="color"
                    value={state.gradientEndColor}
                    onChange={(e) =>
                      onUpdate({ gradientEndColor: e.target.value })
                    }
                    className="w-12 h-10 p-1 border rounded flex-shrink-0"
                  />
                  <input
                    type="text"
                    value={state.gradientEndColor}
                    onChange={(e) =>
                      onUpdate({ gradientEndColor: e.target.value })
                    }
                    className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 flex-1 min-w-0"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Export */}
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6 pb-3">
          <h3 className="font-semibold leading-none tracking-tight text-base sm:text-lg">
            CSS Output
          </h3>
        </div>
        <div className="p-6 pt-0 space-y-3 sm:space-y-4">
          <div>
            <label
              htmlFor="css-output"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Generated CSS
            </label>
            <textarea
              id="css-output"
              value={generateCSS(state)}
              readOnly
              className="w-full h-24 sm:h-32 p-3 mt-1 text-xs sm:text-sm font-mono bg-gray-50 border rounded-md resize-none"
            />
          </div>

          <button
            onClick={handleCopyCSSFunction}
            className={`inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2 w-full ${
              exportStatus === "copied"
                ? "bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500"
                : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus-visible:ring-blue-500"
            }`}
          >
            {exportStatus === "copied" ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy CSS
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
