// src/FeatureFlagClient.ts
import { io, Socket } from "socket.io-client";

export type FlagsMap = Record<string, boolean>;
type Listener = (flags: FlagsMap) => void;

export class FeatureFlagClient {
  private baseUrl: string;
  private socketUrl: string;
  private flags: FlagsMap = {};
  private socket?: Socket;
  private listeners = new Set<Listener>();
  private initialized = false;
  private initializingPromise?: Promise<FlagsMap>;

  constructor(options: { baseUrl: string; socketUrl?: string }) {
    this.baseUrl = options.baseUrl;
    this.socketUrl = options.socketUrl ?? options.baseUrl;
  }

  async init(): Promise<FlagsMap> {
    if (this.initialized) return this.flags;
    if (this.initializingPromise) return this.initializingPromise;

    this.initializingPromise = (async () => {
      await this.reloadFlags();
      this.initialized = true;
      this.connectSocket();
      return this.flags;
    })();

    return this.initializingPromise;
  }

  private async reloadFlags() {
    const res = await fetch(`${this.baseUrl}/sdk/flags`);
    if (!res.ok) {
      throw new Error("Failed to load flags from SDK endpoint");
    }

    const data = await res.json();
    this.flags = data.flags || {};
    this.notify();
  }

  private connectSocket() {
    this.socket = io(this.socketUrl, {
      transports: ["websocket"],
    });

    this.socket.on("connect", () => {
      console.log("[FeatureFlagClient] socket connected");
    });

    this.socket.on("disconnect", () => {
      console.log("[FeatureFlagClient] socket disconnected");
    });

    this.socket.on("flag-updated", async (payload: any) => {
      console.log("[FeatureFlagClient] flag-updated", payload);
      // We don't trust payload for state; always re-sync from backend
      try {
        await this.reloadFlags();
      } catch (err) {
        console.error("[FeatureFlagClient] reloadFlags error", err);
      }
    });
  }

  private notify() {
    for (const listener of this.listeners) {
      listener(this.flags);
    }
  }

  isEnabled(key: string): boolean {
    return !!this.flags[key];
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.flags);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Send user feedback for a specific flag.
   * It calls: POST {baseUrl}/api/flag/:flagKey/feedback
   */
  async sendFeedback(params: {
    flagKey: string;
    rating: number | string;
    comment?: string;
  }): Promise<void> {
    const { flagKey, rating, comment } = params;

    const res = await fetch(
      `${this.baseUrl}/api/flag/${encodeURIComponent(flagKey)}/feedback`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: String(rating), // your backend expects "2", not 2
          comment,
        }),
      }
    );

    if (!res.ok) {
      throw new Error("Failed to send feedback");
    }
  }
}
