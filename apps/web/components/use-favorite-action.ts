"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  fetchWithTimeout,
  RequestTimeoutError,
} from "../lib/fetch-with-timeout";

// Shared write path for favorite buttons: one request at a time, an error
// message on failure, and a server refresh on success.
export function useFavoriteAction() {
  const router = useRouter();
  const [requesting, setRequesting] = useState(false);
  const [refreshing, startRefresh] = useTransition();
  const [error, setError] = useState<string | null>(null);
  // A ref, not state: a second click can land before React re-renders.
  const inFlight = useRef(false);

  // `doneOn` lists error statuses that still mean the user's intent is met
  // (e.g. 404 when removing something already removed).
  async function run(url: string, init: RequestInit, doneOn: number[] = []) {
    if (inFlight.current) return;
    inFlight.current = true;
    setRequesting(true);
    setError(null);

    try {
      const response = await fetchWithTimeout(url, init);

      if (response.ok || doneOn.includes(response.status)) {
        startRefresh(() => router.refresh());
        return;
      }

      const data = await response.json().catch(() => null);
      setError(data?.error?.message ?? "Something went wrong. Please try again.");
    } catch (err) {
      if (err instanceof RequestTimeoutError) {
        // Giving up waiting says nothing about what the server did: the
        // request may have been applied. Re-read the list so the screen shows
        // the truth; retrying is safe (404 on remove and 409 on save count
        // as done).
        setError(
          "This is taking too long, so we reloaded your list. If the pet is still here, try again."
        );
        startRefresh(() => router.refresh());
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      inFlight.current = false;
      setRequesting(false);
    }
  }

  return { run, pending: requesting || refreshing, error };
}
