export type HeadlineState = {
  text: string;
  fontSize: number;
  fontFamily: string;
  fontWeight: string;
  gradientEnabled: boolean;
  solidColor: string;
  gradientDirection: "to right" | "to left" | "to bottom" | "to top";
  gradientStartColor: string;
  gradientEndColor: string;
};
