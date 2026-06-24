import { useEffect, useMemo, useState } from "react";
import { Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const isMobileViewport = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 767px)").matches;

export default function PwaInstallBanner() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [dismissed, setDismissed] = useState(false);
  const [isStandalone] = useState(
    () =>
      typeof window !== "undefined" &&
      (window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true)
  );
  const [isMobile, setIsMobile] = useState(() => isMobileViewport());

  useEffect(() => {
    const handleResize = () => setIsMobile(isMobileViewport());
    window.addEventListener("resize", handleResize);

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  const showBanner = useMemo(
    () => isMobile && !isStandalone && !dismissed,
    [dismissed, isMobile, isStandalone]
  );

  if (!showBanner) return null;

  const handleInstall = async () => {
    if (!installPrompt) return;

    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] md:hidden">
      <div className="glass-panel mx-auto flex max-w-md items-center gap-3 rounded-lg px-4 py-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Download className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Install TaskFlow</p>
          <p className="text-xs text-muted-foreground">
            Add the app to your home screen for faster access.
          </p>
        </div>
        {installPrompt ? (
          <Button size="sm" className="h-8 px-3" onClick={handleInstall}>
            Install
          </Button>
        ) : (
          <a
            href="/manifest.webmanifest"
            className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground"
          >
            App
          </a>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => setDismissed(true)}
          title="Dismiss"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
