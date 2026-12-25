'use client';

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import type { Locale } from '@/types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

declare global {
  interface Window {
    __bip?: BeforeInstallPromptEvent | null;
  }
  interface Navigator {
    standalone?: boolean;
  }
}

export function InstallAppButton({ locale }: { locale: Locale }) {
  const hi = locale === 'hi';
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean(window.navigator.standalone);
    if (isStandalone) {
      setInstalled(true);
      return;
    }

    if (window.__bip) {
      setDeferredPrompt(window.__bip);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      const bip = e as BeforeInstallPromptEvent;
      window.__bip = bip;
      setDeferredPrompt(bip);
    };

    const handleInstalled = () => {
      window.__bip = null;
      setDeferredPrompt(null);
      setInstalled(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  if (installed) return null;

  const handleInstall = async () => {
    const promptEvent = deferredPrompt || window.__bip;
    if (promptEvent) {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice.catch(() => null);
      if (choice?.outcome === 'accepted') {
        window.__bip = null;
        setDeferredPrompt(null);
        setInstalled(true);
      }
      return;
    }

    const isIOS = /iPad|iPhone|iPod/.test(window.navigator.userAgent || '');
    window.alert(
      isIOS
        ? hi
          ? 'Safari में Share बटन दबाएँ और “Add to Home Screen” चुनें।'
          : 'Tap Share in Safari and choose “Add to Home Screen”.'
        : hi
          ? 'इंस्टॉल करने के लिए ब्राउज़र के एड्रेस बार या मेनू में “Install App” चुनें।'
          : 'Use the Install icon in your browser address bar or menu to install the app.',
    );
  };

  return (
    <div className="pt-1">
      <button
        type="button"
        onClick={() => void handleInstall()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/[0.22] bg-[#f26b1d]/[0.16] px-3.5 py-[7px] text-[0.84rem] font-semibold text-white transition-colors hover:border-[#ffb27a]/60 hover:bg-[#f26b1d]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb27a]"
      >
        <Download className="h-[15px] w-[15px]" strokeWidth={2.1} aria-hidden="true" />
        <span>{hi ? 'ऐप इंस्टॉल करें' : 'Install App'}</span>
      </button>
    </div>
  );
}
