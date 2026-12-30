"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { ToastProvider } from "@/components/ui/Toast";
import { ChatProvider } from "@/components/chatbot/ChatProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <LazyMotion features={domMax} strict>
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <ChatProvider>{children}</ChatProvider>
          </ToastProvider>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
