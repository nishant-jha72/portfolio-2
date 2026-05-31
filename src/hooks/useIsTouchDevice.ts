"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getIsTouchDevice() {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
}

function getServerSnapshot() {
  return false;
}

export function useIsTouchDevice() {
  return useSyncExternalStore(subscribe, getIsTouchDevice, getServerSnapshot);
}
