"use client";

import { motion } from "framer-motion";
import {
  Receipt,
  Briefcase,
  ListChecks,
  FileText,
} from "lucide-react";
import FloatingCard from "@/components/FloatingCard";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#eeedf5] dark:bg-[#0d0d1a] transition-colors duration-500">
      {/* ================= BACKGROUND BLOBS ================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Top-right decorative pill shapes */}
        <div className="absolute -top-10 right-20 w-64 h-16 bg-[#d8d6e8]/60 dark:bg-slate-700/20 rounded-full rotate-[30deg] blur-[2px]" />
        <div className="absolute top-16 right-0 w-72 h-14 bg-[#d8d6e8]/50 dark:bg-slate-700/15 rounded-full rotate-[-5deg] blur-[2px]" />
        <div className="absolute top-40 -right-10 w-56 h-14 bg-[#d8d6e8]/50 dark:bg-slate-700/15 rounded-full rotate-[10deg] blur-[2px]" />

        {/* Left side decorative pill shapes */}
        <div className="absolute top-32 -left-16 w-52 h-14 bg-[#d8d6e8]/50 dark:bg-slate-700/15 rounded-full rotate-[50deg] blur-[2px]" />
        <div className="absolute top-72 -left-10 w-44 h-12 bg-[#d8d6e8]/40 dark:bg-slate-700/10 rounded-full rotate-[80deg] blur-[2px]" />

        {/* Bottom decorative pills */}
        <div className="absolute bottom-20 left-10 w-48 h-12 bg-[#d8d6e8]/40 dark:bg-slate-700/10 rounded-full rotate-[15deg] blur-[2px]" />
        <div className="absolute bottom-32 right-40 w-40 h-12 bg-[#d8d6e8]/30 dark:bg-slate-700/10 rounded-full rotate-[-15deg] blur-[2px]" />
        <div className="absolute bottom-15 right-60 w-55 h-12 bg-[#d8d6e8]/30 dark:bg-slate-700/10 rounded-full rotate-[15deg] blur-[2px]" />

        {/* Large subtle blobs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-100/30 dark:bg-blue-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-100/20 dark:bg-purple-900/10 rounded-full blur-3xl" />
      </div>

      {/* ================= THEME TOGGLE ================= */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* ================= HERO CONTENT ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28 min-h-screen flex items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
              }
            }
          }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full"
        >
          {/* -------- LEFT COLUMN -------- */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="max-w-xl"
          >
            <h1 className="text-[2.75rem] sm:text-5xl lg:text-[3.5rem] xl:text-6xl leading-[1.12] tracking-tight font-light text-slate-400 dark:text-slate-500">
              A single platform to{" "}
              <span className="font-bold text-slate-700 dark:text-slate-200">
                manage
              </span>{" "}
              every part of your{" "}
              <span className="font-bold text-slate-700 dark:text-slate-200">
                legal work
              </span>
            </h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
              }}
              className="mt-8 text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-md"
            >
              Track matters, coordinate schedules, manage clients, centralize
              documents, and handle communication – all in one system.
            </motion.p>
          </motion.div>

          {/* -------- RIGHT COLUMN: FLOATING CARDS -------- */}
          <div className="relative h-[420px] sm:h-[480px] lg:h-[520px]">
            {/* Billing — Blue gradient, top-right area */}
            <FloatingCard
              color="blue"
              label="Billing"
              rotation={3}
              icon={<Receipt className="w-6 h-5" />}
              className="top-[8%] left-[30%] sm:left-[28%] lg:left-[25%] z-30"
              floatDuration={5.5}
            />

            {/* Matters — Orange, mid-left */}
            <FloatingCard
              color="orange"
              label="Matters"
              rotation={-8}
              icon={<Briefcase className="w-5 h-5" />}
              className="top-[38%] left-[2%] sm:left-[4%] z-20"
              floatDuration={6}
            />

            {/* John Doe — Portal variant, center area */}
            <FloatingCard
              variant="portal"
              label="John Doe – Portal"
              rotation={2}
              portalSubtitle="Hey! Could you please review a document for me?"
              portalMeta="MAT-2314 · 2 h ago"
              className="top-[38%] left-[32%] sm:left-[40%] z-40"
              floatDuration={7}
            />

            {/* Tasks — Dark purple, bottom-center */}
            <FloatingCard
              color="purple"
              label="Tasks"
              rotation={7}
              icon={<ListChecks className="w-5 h-5" />}
              className="top-[64%] left-[10%] sm:left-[14%] z-20"
              floatDuration={5.8}
            />

            {/* Documents — Dark with orange accent, bottom-right */}
            <FloatingCard
              color="dark"
              label="Documents"
              rotation={-4}
              icon={<FileText className="w-5 h-5" />}
              className="top-[76%] left-[52%] sm:left-[52%] z-10"
              floatDuration={6.3}
            />
          </div>
        </motion.div>
      </div>
    </main>
  );
}
