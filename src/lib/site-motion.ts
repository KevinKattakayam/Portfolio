"use client";

import { useSyncExternalStore } from "react";

const storageKey = "kk-reduce-motion";
const changeEvent = "kk:motion-preference";
const mediaQuery = "(prefers-reduced-motion: reduce)";
let sessionPreference: boolean | undefined;

function preference() {
  if (sessionPreference !== undefined) return sessionPreference;
  try {
    return window.localStorage.getItem(storageKey) === "true";
  } catch {
    return false;
  }
}

function subscribe(notify: () => void) {
  const system = window.matchMedia(mediaQuery);
  system.addEventListener("change", notify);
  window.addEventListener("storage", notify);
  window.addEventListener(changeEvent, notify);
  return () => {
    system.removeEventListener("change", notify);
    window.removeEventListener("storage", notify);
    window.removeEventListener(changeEvent, notify);
  };
}

const reduced = () => preference() || window.matchMedia(mediaQuery).matches;
const serverPreference = () => true;

export function useSiteReducedMotion() {
  return useSyncExternalStore(subscribe, reduced, serverPreference);
}

export function useMotionPreference() {
  return useSyncExternalStore(subscribe, preference, () => false);
}

export function setMotionPreference(value: boolean) {
  try {
    window.localStorage.setItem(storageKey, String(value));
    sessionPreference = undefined;
  } catch {
    // The setting still applies for this tab when storage is disabled.
    sessionPreference = value;
  }
  window.dispatchEvent(new Event(changeEvent));
}
