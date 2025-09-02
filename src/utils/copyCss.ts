import { HeadlineState } from "../types";

const generateCSS = (state: HeadlineState) => {
  const colorStyle = state.gradientEnabled
    ? `background: linear-gradient(${state.gradientDirection}, ${state.gradientStartColor}, ${state.gradientEndColor});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;`
    : `color: ${state.solidColor};`;

  return `.headline {
  font-family: "${state.fontFamily}", sans-serif;
  font-size: ${state.fontSize}px;
  font-weight: ${state.fontWeight};
  ${colorStyle}
  line-height: 1.2;
  margin: 0;
}`;
};

const handleCopyCSS = async (
  state: HeadlineState,
  setExportStatus: (status: "idle" | "copied") => void
) => {
  const cssString = generateCSS(state);

  try {
    await navigator.clipboard.writeText(cssString);
    setExportStatus("copied");
    setTimeout(() => setExportStatus("idle"), 2000);
  } catch (err) {
    console.error("Failed to copy to clipboard:", err);
  }
};
export { generateCSS, handleCopyCSS };
