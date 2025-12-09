// src/index.ts
import { FeatureFlagClient } from "./FeatureFlagClient";
import { createUseFeatureFlag } from "./useFeatureFlag";

const defaultClient = new FeatureFlagClient({
  baseUrl: "http://localhost:3000", // adjust if needed
});

export const featureFlagClient = defaultClient;
export const useFeatureFlag = createUseFeatureFlag(defaultClient);

export { FeatureFlagClient, createUseFeatureFlag };
export type { FlagsMap } from "./FeatureFlagClient";

// New helper for feedback
export async function sendFlagFeedback(params: {
  flagKey: string;
  rating: number | string;
  comment?: string;
}) {
  return defaultClient.sendFeedback(params);
}
