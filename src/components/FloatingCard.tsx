"use client";

import React from "react";
import { motion } from "framer-motion";

export type FloatingCardProps = {
  color?: "blue" | "orange" | "purple" | "dark";
  rotation?: number;
  icon?: React.ReactNode;
  label?: string;
  variant?: "default" | "portal";
  className?: string;
  animationDelay?: number;
  floatDuration?: number;
  portalSubtitle?: string;
  portalMeta?: string;
};

const colorStyles: Record<string, string> = {
  blue: "bg-gradient-to-r from-blue-500 to-blue-600 text-white",
  orange: "bg-orange-400 text-white",
  purple: "bg-[#1e1145] text-white dark:bg-[#2a1a5e]",
  dark: "bg-[#1e1145] dark:bg-[#2a1a5e]",
};

export default function FloatingCard({
  color = "blue",
  rotation = 0,
  icon,
  label,
  variant = "default",
  className = "",
  animationDelay = 0,
  floatDuration = 5,
  portalSubtitle,
  portalMeta,
}: FloatingCardProps) {
  const floatAnimation = {
    y: [0, -8, 0],
    rotate: [rotation - 0.8, rotation + 0.8, rotation - 0.8],
  };

  const entrance = {
    hidden: { opacity: 0, y: 30, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut" as const,
        delay: animationDelay,
      },
    },
  };

  if (variant === "portal") {
    return (
      <motion.div
        variants={entrance}
        initial="hidden"
        animate="visible"
        whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.2 } }}
        className={`absolute ${className}`}
        style={{ rotate: `${rotation}deg` }}
      >
        <motion.div
          animate={floatAnimation}
          transition={{
            duration: floatDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex items-center gap-4 rounded-2xl bg-white/70 dark:bg-[#1e1145]/60 px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-white/40 dark:border-white/10 backdrop-blur-md cursor-pointer group"
        >
          {/* Avatar Container with glowing effect */}
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center text-white shadow-inner overflow-hidden ring-2 ring-white/50 dark:ring-white/10">
              <svg viewBox="0 0 36 36" className="w-8 h-8 mt-1 opacity-90">
                <circle cx="18" cy="14" r="7" fill="currentColor" />
                <circle cx="18" cy="36" r="14" fill="currentColor" />
              </svg>
            </div>
            {/* Online status indicator */}
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-[#2a1a5e]" />
          </div>

          {/* Text content */}
          <div className="flex flex-col min-w-0 pr-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">
                {label}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 font-medium">
                Client
              </span>
            </div>
            {portalSubtitle && (
              <span className="text-xs text-slate-600 dark:text-slate-300 leading-tight mt-0.5 line-clamp-1">
                {portalSubtitle}
              </span>
            )}
            {portalMeta && (
              <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                {portalMeta}
              </span>
            )}
          </div>
        </motion.div>
      </motion.div>
    );
  }

  // Default pill variant
  const isDocuments = color === "dark";

  return (
    <motion.div
      variants={entrance}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.2 } }}
      className={`absolute ${className}`}
      style={{ rotate: `${rotation}deg` }}
    >
      <motion.div
        animate={floatAnimation}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`
          flex items-center gap-3 rounded-full px-7 py-4
          shadow-[0_10px_40px_rgba(0,0,0,0.1)] transition-shadow duration-300
          hover:shadow-[0_15px_50px_rgba(0,0,0,0.15)]
          border border-white/20
          ${colorStyles[color]}
        `}
      >
        {icon && (
          <span className={`shrink-0 ${isDocuments ? "text-orange-400" : "opacity-90"}`}>
            {icon}
          </span>
        )}
        <span
          className={`text-lg font-bold whitespace-nowrap ${isDocuments ? "text-orange-400" : ""
            }`}
        >
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}
