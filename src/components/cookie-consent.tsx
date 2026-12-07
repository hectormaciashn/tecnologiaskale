"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

export type Consent = { necessary: true; analytics: boolean; date: string };

const KEY = "sm-cookie-consent-v1";
const EVENT = "sm-consent-change";
const OPEN_EVENT = "sm-consent-open";

function read(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** Devuelve el consentimiento guardado o null. Úselo antes de cargar cualquier script analítico. */
export function getConsent(): Consent | null {
  const raw = read();
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Consent;
  } catch {
    return null;
  }
}

function save(analytics: boolean) {
  const value: Consent = { necessary: true, analytics, date: new Date().toISOString() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode): the banner will show again next visit */
  }
  window.dispatchEvent(new Event(EVENT));
}

let forcedOpen = false;

function subscribe(cb: () => void) {
  const onOpen = () => {
    forcedOpen = true;
    cb();
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  window.addEventListener(OPEN_EVENT, onOpen);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
    window.removeEventListener(OPEN_EVENT, onOpen);
  };
}

function getVisible() {
  return forcedOpen || read() === null;
}

export function CookieConsent() {
  const visible = useSyncExternalStore(subscribe, getVisible, () => false);

  if (!visible) return null;

  const choose = (analytics: boolean) => {
    forcedOpen = false;
    save(analytics);
  };

  return (
    <div
      role="region"
      aria-label="Preferencias de cookies"
      className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-5"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 rounded-md border border-line bg-white p-5 shadow-panel md:flex-row md:items-center md:gap-8 md:p-6">
        <p className="text-[0.9375rem] leading-relaxed text-ink-muted md:flex-1">
          Usamos almacenamiento técnico necesario para que el sitio funcione. Con su permiso, también usaríamos
          cookies de medición para entender cómo se usa el sitio y mejorarlo. Más detalles en la{" "}
          <Link href="/cookies" className="link-underline">
            política de cookies
          </Link>
          .
        </p>
        <div className="flex flex-col gap-2 sm:flex-row md:shrink-0">
          <button type="button" className="btn-outline" onClick={() => choose(false)}>
            Solo necesarias
          </button>
          <button type="button" className="btn-dark" onClick={() => choose(true)}>
            Aceptar medición
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Preferencias de cookies
    </button>
  );
}
