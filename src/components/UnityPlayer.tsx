"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { UnityBuild } from "@/lib/builds";

type UnityInstance = {
  SetFullscreen: (value: number) => void;
  Quit: () => Promise<void>;
};

declare global {
  interface Window {
    createUnityInstance?: (
      canvas: HTMLCanvasElement,
      config: Record<string, unknown>,
      onProgress?: (progress: number) => void,
    ) => Promise<UnityInstance>;
  }
}

type Status = "idle" | "loading" | "ready" | "error";

/**
 * Plays a Unity WebGL export in place.
 *
 * The download is gated behind an explicit click: a WebGL build is tens of
 * megabytes, and nobody browsing a portfolio agreed to spend that on scroll.
 */
export function UnityPlayer({
  build,
  accent,
  title,
}: {
  build: UnityBuild;
  accent: string;
  title: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const instanceRef = useRef<UnityInstance | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");

  // Tear the engine down on unmount, otherwise its render loop and audio
  // context survive client-side navigation away from the page.
  useEffect(() => {
    return () => {
      instanceRef.current?.Quit().catch(() => {});
      instanceRef.current = null;
    };
  }, []);

  const start = useCallback(async () => {
    if (status === "loading" || status === "ready") return;
    setStatus("loading");
    setProgress(0);

    try {
      if (!window.createUnityInstance) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = build.loaderUrl;
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () =>
            reject(new Error("Falha ao carregar o loader da Unity."));
          document.body.appendChild(script);
        });
      }

      const canvas = canvasRef.current;
      if (!canvas) throw new Error("Canvas indisponível.");
      if (!window.createUnityInstance) {
        throw new Error("createUnityInstance não foi registrado.");
      }

      const instance = await window.createUnityInstance(
        canvas,
        {
          dataUrl: build.dataUrl,
          frameworkUrl: build.frameworkUrl,
          codeUrl: build.codeUrl,
          streamingAssetsUrl: build.streamingAssetsUrl,
          companyName: build.companyName,
          productName: build.productName,
          productVersion: build.productVersion,
        },
        (value) => setProgress(Math.round(value * 100)),
      );

      instanceRef.current = instance;
      setStatus("ready");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Erro desconhecido ao iniciar.",
      );
      setStatus("error");
    }
  }, [build, status]);

  return (
    <div
      className="relative aspect-video w-full overflow-hidden border border-iron bg-black"
      style={{ ["--section-accent" as string]: accent }}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        tabIndex={-1}
        style={{ display: status === "ready" ? "block" : "none" }}
      />

      {status !== "ready" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-ink px-6 text-center">
          {status === "idle" && (
            <>
              <p className="eyebrow">Jogar no navegador</p>
              <h3 className="display text-2xl text-parchment md:text-3xl">
                {title}
              </h3>
              <button
                type="button"
                onClick={start}
                className="btn btn--solid"
                style={{ ["--section-accent" as string]: accent }}
              >
                ▶ Iniciar
              </button>
              <p className="max-w-sm text-xs text-ash">
                O build é baixado só depois deste clique. Recomendado em desktop,
                com teclado e mouse.
              </p>
            </>
          )}

          {status === "loading" && (
            <>
              <p className="eyebrow">Carregando</p>
              <div className="h-px w-64 max-w-full bg-iron">
                <div
                  className="h-full transition-[width] duration-300"
                  style={{ width: `${progress}%`, background: accent }}
                />
              </div>
              <p className="font-mono text-sm text-bone">{progress}%</p>
            </>
          )}

          {status === "error" && (
            <>
              <p className="eyebrow" style={{ color: accent }}>
                Falha ao iniciar
              </p>
              <p className="max-w-md text-sm text-bone">{message}</p>
              <button type="button" onClick={start} className="btn">
                Tentar de novo
              </button>
            </>
          )}
        </div>
      )}

      {status === "ready" && (
        <button
          type="button"
          onClick={() => instanceRef.current?.SetFullscreen(1)}
          // No backdrop blur: this button sits over a live WebGL canvas, where
          // the blur would force the compositor to read the frame back every
          // time the game paints.
          className="absolute right-3 bottom-3 border border-steel bg-void/90 px-3 py-1.5 font-mono text-[11px] tracking-wider text-parchment transition-colors hover:border-parchment"
        >
          ⛶ TELA CHEIA
        </button>
      )}
    </div>
  );
}

/** Fallback for exports where only Unity's own index.html could be found. */
export function UnityIframe({ src, title }: { src: string; title: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden border border-iron bg-black">
      <iframe
        src={src}
        title={title}
        className="h-full w-full"
        allow="fullscreen; autoplay; gamepad; xr-spatial-tracking"
        loading="lazy"
      />
    </div>
  );
}
