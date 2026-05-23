"use client";

import React, { useState, useEffect } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SplashScreen } from "@/components/SplashScreen";
import { Dashboard } from "@/components/Dashboard";
import { CurriculumSelector } from "@/components/CurriculumSelector";
import { VideoPlayer } from "@/components/VideoPlayer";
import { useAppContext } from "@/context/AppContext";
import { Topic } from "@/data/curriculum";
import { GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const context = useAppContext();
  
  const [showSplash, setShowSplash] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [activeTab, setActiveTab] = useState<"learn" | "dashboard">("learn");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && context.userName) {
      setShowSplash(false);
    }
  }, [mounted, context.userName]);

  if (!mounted) {
    return <div className="min-h-screen bg-slate-50 dark:bg-slate-950" />;
  }

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen pb-20 sm:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <GraduationCap className="w-8 h-8" />
            <span className="text-xl font-bold tracking-tight hidden sm:block">EğitimPlatformu</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {selectedTopic ? (
            <motion.div
              key="video-player"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <VideoPlayer 
                topic={selectedTopic} 
                onBack={() => setSelectedTopic(null)} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="main-content"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              {/* Custom Tabs */}
              <div className="flex p-1 bg-slate-200/50 dark:bg-slate-800/50 rounded-xl w-fit mx-auto sm:mx-0">
                <button
                  onClick={() => setActiveTab("learn")}
                  className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    activeTab === "learn" 
                      ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm" 
                      : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  }`}
                >
                  Öğrenmeye Başla
                </button>
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    activeTab === "dashboard" 
                      ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm" 
                      : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  }`}
                >
                  Başarı Paneli
                </button>
              </div>

              {activeTab === "learn" ? (
                <CurriculumSelector onSelectTopic={setSelectedTopic} />
              ) : (
                <Dashboard />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
