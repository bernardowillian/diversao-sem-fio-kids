"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const serverValue = () => "";

export function HexValue({ token }: { token: string }) {
  const hex = useSyncExternalStore(
    subscribe,
    () => getComputedStyle(document.documentElement).getPropertyValue(`--color-${token}`).trim().toUpperCase(),
    serverValue,
  );

  return <code className="text-caption">{hex}</code>;
}
