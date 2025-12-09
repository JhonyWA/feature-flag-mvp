// src/useFeatureFlag.ts
import { useEffect, useState } from "react";
import type { FeatureFlagClient } from "./FeatureFlagClient";

export function createUseFeatureFlag(client: FeatureFlagClient) {
  return function useFeatureFlag(key: string) {
    const [enabled, setEnabled] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
      let unsubscribe: (() => void) | null = null;
      let cancelled = false;

      client
        .init()
        .then(() => {
          if (cancelled) return;

          setEnabled(client.isEnabled(key));
          setReady(true);

          unsubscribe = client.subscribe((flags) => {
            setEnabled(!!flags[key]);
          });
        })
        .catch((err) => {
          console.error("[useFeatureFlag] init error", err);
          setReady(true);
        });

      return () => {
        cancelled = true;
        if (unsubscribe) unsubscribe();
      };
    }, [key]);

    return { enabled, ready };
  };
}
