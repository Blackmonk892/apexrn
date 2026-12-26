"use client";

import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { BASE_PATH } from "@/lib/base-path";
import shotSizes from "@/generated/preview-shots.json";
import { usePreset } from "@/lib/preset";

type Mode = "light" | "dark";
const MIN_HEIGHT = 320;
const noopSubscribe = () => () => {};
// CSS px size of each static screenshot (written by scripts/capture-previews.mjs).
const SHOTS = shotSizes as Record<string, Record<string, { w: number; h: number }>>;

function exampleUrl(slug: string, id: string, mode: Mode, preset: string) {
  return `${BASE_PATH}/preview/index.html?theme=${mode}&preset=${preset}#/example/${slug}/${id}`;
}

export function ComponentPreview({ slug, id, title, minHeight = MIN_HEIGHT, children }: { slug: string; id: string; title: string; minHeight?: number; children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const preset = usePreset();
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const siteMode: Mode = mounted && resolvedTheme === "dark" ? "dark" : "light";
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [override, setOverride] = useState<Mode | null>(null);
  const [src, setSrc] = useState<string | undefined>();
  const [ready, setReady] = useState(false);
  const [liveHeight, setLiveHeight] = useState<number | null>(null);
  const [loadedSize, setLoadedSize] = useState<{ w: number; h: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [shotFailed, setShotFailed] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  const mode = override ?? siteMode;
  const latest = useRef({ mode, preset });
  useEffect(() => {
    latest.current = { mode, preset };
  });

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSrc(exampleUrl(slug, id, latest.current.mode, latest.current.preset));
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [slug, id]);

  const send = useCallback((message: object) => {
    frameRef.current?.contentWindow?.postMessage(message, window.location.origin);
  }, []);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== window.location.origin || e.source !== frameRef.current?.contentWindow) return;
      const d = e.data as { type?: string; height?: number; message?: string } | null;
      if (d?.type === "apexrn:ready") {
        setReady(true);
        send({ type: "apexrn:theme", mode: latest.current.mode });
        send({ type: "apexrn:preset", preset: latest.current.preset });
      } else if (d?.type === "apexrn:resize" && typeof d.height === "number" && Number.isFinite(d.height) && d.height > 0) {
        setLiveHeight(Math.max(minHeight, Math.ceil(d.height)));
      } else if (d?.type === "apexrn:error") {
        setError(typeof d.message === "string" ? d.message : "The example failed to render.");
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [send, minHeight]);

  useEffect(() => {
    if (!ready) return;
    send({ type: "apexrn:theme", mode });
    // A frame whose color-scheme differs from its document gets an opaque white canvas; keep both on the box's mode.
    try {
      const root = frameRef.current?.contentDocument?.documentElement;
      root?.style.setProperty("color-scheme", mode);
    } catch {}
  }, [ready, mode, send]);
  useEffect(() => {
    if (ready) send({ type: "apexrn:preset", preset });
  }, [ready, preset, send]);

  // Until the iframe reports its height the box is as tall as the screenshot, so the cross-fade never jumps.
  const shot = SHOTS[slug]?.[`${id}-${mode}`] ?? loadedSize;
  const height = liveHeight ?? Math.max(minHeight, shot?.h ?? 0);

  const openUrl = exampleUrl(slug, id, mode, preset);

  return (
    <div className="ax-preview" ref={boxRef}>
      <div className="ax-preview-bar">
        <div role="tablist" aria-label={`${title} example`} className="ax-tabs">
          {(["preview", "code"] as const).map((t) => (
            <button key={t} type="button" role="tab" id={`${slug}-${id}-tab-${t}`} aria-selected={tab === t} aria-controls={`${slug}-${id}-panel-${t}`} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="ax-preview-actions">
          <button type="button" className="ax-mini" aria-label={`${title} preview in dark mode`} aria-pressed={mode === "dark"} onClick={() => setOverride(mode === "dark" ? "light" : "dark")}>
            {mode === "dark" ? "Dark" : "Light"}
          </button>
          <a className="ax-mini" href={openUrl} target="_blank" rel="noopener noreferrer">
            Open ↗<span className="sr-only"> {title} example in a new tab</span>
          </a>
        </div>
      </div>
      <div role="tabpanel" id={`${slug}-${id}-panel-preview`} aria-labelledby={`${slug}-${id}-tab-preview`} hidden={tab !== "preview"} className="ax-preview-stage" data-box={mode} data-ready={ready || undefined} style={{ minHeight: height }}>
        {!shotFailed && (
          // eslint-disable-next-line @next/next/no-img-element -- static export, fixed dimensions
          <img className="ax-shot" src={`${BASE_PATH}/previews/${slug}/${id}-${mode}.png`} width={shot?.w} height={shot?.h} alt="" aria-hidden="true" onLoad={(e) => setLoadedSize({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })} onError={() => setShotFailed(true)} />
        )}
        {src && <iframe ref={frameRef} className="ax-frame" title={`${title} example`} src={src} loading="lazy" style={{ height }} />}
        {error && <p className="ax-preview-error" role="alert">{error}</p>}
      </div>
      <div role="tabpanel" id={`${slug}-${id}-panel-code`} aria-labelledby={`${slug}-${id}-tab-code`} hidden={tab !== "code"} className="ax-preview-code">
        {children}
      </div>
    </div>
  );
}
