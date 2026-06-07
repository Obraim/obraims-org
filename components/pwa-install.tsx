"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaInstall() {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Register service worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
      // Show banner after 3 seconds
      setTimeout(() => setShowBanner(true), 3000);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") {
      setIsInstalled(true);
    }
    setShowBanner(false);
    setInstallPrompt(null);
  };

  if (isInstalled || !showBanner || !installPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-sm rounded-xl border border-white/20 bg-[#071716] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:left-auto sm:right-6 sm:w-80">
      <div className="flex items-start gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/obraims-icon-72.png" alt="Obraims" className="h-12 w-12 rounded-xl" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white">Install Obraims</p>
          <p className="mt-0.5 text-xs text-slate-400">Add to your home screen for quick access</p>
        </div>
        <button
          onClick={() => setShowBanner(false)}
          className="text-white/40 hover:text-white/70 transition"
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          onClick={handleInstall}
          className="flex-1 rounded-lg bg-white px-4 py-2 text-center text-sm font-semibold text-[#071716] transition hover:bg-slate-100"
        >
          Install app
        </button>
        <button
          onClick={() => setShowBanner(false)}
          className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/10"
        >
          Not now
        </button>
      </div>
    </div>
  );
}
