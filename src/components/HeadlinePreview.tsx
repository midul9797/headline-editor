"use client";

import { motion } from "framer-motion";
import { HeadlineState } from "../types";

interface HeadlinePreviewProps extends HeadlineState {}

export default function HeadlinePreview({
  text,
  fontSize,
  fontFamily,
  fontWeight,
  gradientEnabled,
  solidColor,
  gradientDirection,
  gradientStartColor,
  gradientEndColor,
}: HeadlinePreviewProps) {
  const getTextStyle = () => {
    const baseStyle = {
      fontSize: `${fontSize}px`,
      fontFamily,
      fontWeight,
      lineHeight: 1.2,
    };

    if (gradientEnabled) {
      return {
        ...baseStyle,
        backgroundImage: `linear-gradient(${gradientDirection}, ${gradientStartColor}, ${gradientEndColor})`,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      };
    }

    return {
      ...baseStyle,
      color: solidColor,
    };
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
  };

  return (
    <div className="max-w-4xl mx-auto px-8 text-center ">
      <motion.h1
        style={getTextStyle()}
        className="font-bold text-balance"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={text} // Re-animate when text changes
      >
        {text.split("").map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            variants={letterVariants}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.h1>
    </div>
  );
}
