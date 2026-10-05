"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Status = "idle" | "submitting" | "success" | "error";

export default function ProfileForm() {
  const router = useRouter();

  const [schedule, setSchedule] = useState("");
  const [budget, setBudget] = useState("");
  const [livingSpace, setLivingSpace] = useState("");
  const [activityLevel, setActivityLevel] = useState("");

  const [hasProfile, setHasProfile] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Derived state: determine empty vs ready from the required fields,
  // so we do not need an extra useState.
  const isComplete =
    schedule.trim() !== "" &&
    budget.trim() !== "" &&
    livingSpace.trim() !== "" &&
    activityLevel.trim() !== "";

  // Map the component to the five visible states in the state diagram.
  const visualState =
    status === "submitting" ||
    status === "success" ||
    status === "error"
      ? status
      : isComplete
        ? "ready"
        : "empty";

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch("/api/profile");

        if (!response.ok) return;

        const data = await response.json();

        if (data.profile) {
          setHasProfile(true);
          setSchedule(data.profile.schedule ?? "");
          setBudget(
            data.profile.budget !== null &&
              data.profile.budget !== undefined
              ? String(data.profile.budget)
              : ""
          );
          setLivingSpace(data.profile.livingSpace ?? "");
          setActivityLevel(data.profile.activityLevel ?? "");
        }
      } catch {
        // If the initial profile load fails,
        // allow the form to remain usable.
      }
    }

    loadProfile();
  }, []);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!isComplete || status === "submitting") return;

    // Transition: ready -> submitting,
    // or error -> submitting when the user retries.
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/profile", {
        method: hasProfile ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          schedule,
          budget: Number(budget),
          livingSpace,
          activityLevel,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Transition: submitting -> error
        // for 400 or 500 responses.
        setErrorMessage(
          data?.error?.message ?? "Something went wrong."
        );
        setStatus("error");
        return;
      }

      // Transition: submitting -> success
      // for POST 201 or PATCH 200.
      setHasProfile(true);
      setStatus("success");

      // Refresh Server Components that depend on profile data.
      router.refresh();
    } catch {
      // Transition: submitting -> error if the network request fails.
      // This prevents the form from getting stuck in submitting.
      setErrorMessage("Network error. Please try again.");
      setStatus("error");
    }
  }

  function handleEdit() {
    // Clear success/error feedback when the user edits the form.
    // The derived visual state will become ready or empty
    // depending on whether the required fields remain complete.
    if (status === "success" || status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        maxWidth: 420,
      }}
    >
      <p style={{ fontSize: "0.875rem", color: "#171515" }}>
        Current state: <strong>{visualState}</strong>
      </p>

      <div>
        <label style={{ display: "block", marginBottom: 4 }}>
          Schedule
          <input
            type="text"
            value={schedule}
            disabled={status === "submitting"}
            onChange={(e) => {
              setSchedule(e.target.value);
              handleEdit();
            }}
            className="w-full rounded-lg border border-neutral-400 px-3 py-2 text-sm focus:border-blue-400 focus:outline-none"
          />
        </label>
      </div>

      <div>
        <label style={{ display: "block", marginBottom: 4 }}>
          Monthly Budget ($)
          <input
            type="number"
            value={budget}
            disabled={status === "submitting"}
            onChange={(e) => {
              setBudget(e.target.value);
              handleEdit();
            }}
            className="w-full rounded-lg border border-neutral-400 px-3 py-2 text-sm focus:border-blue-400 focus:outline-none"
          />
        </label>
      </div>

      <div>
        <label style={{ display: "block", marginBottom: 4 }}>
          Living Space
          <input
            type="text"
            value={livingSpace}
            disabled={status === "submitting"}
            onChange={(e) => {
              setLivingSpace(e.target.value);
              handleEdit();
            }}
            className="w-full rounded-lg border border-neutral-400 px-3 py-2 text-sm focus:border-blue-400 focus:outline-none"
          />
        </label>
      </div>

      <div>
        <label style={{ display: "block", marginBottom: 4 }}>
          Activity Level
          <input
            type="text"
            value={activityLevel}
            disabled={status === "submitting"}
            onChange={(e) => {
              setActivityLevel(e.target.value);
              handleEdit();
            }}
            className="w-full rounded-lg border border-neutral-400 px-3 py-2 text-sm focus:border-blue-400 focus:outline-none"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={!isComplete || status === "submitting"}
        className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {status === "submitting"
          ? "Saving..."
          : hasProfile
            ? "Update Profile"
            : "Save Profile"}
      </button>

      {status === "success" && (
        <p style={{ color: "green", margin: 0 }}>
          Profile saved successfully.
        </p>
      )}

      {status === "error" && (
        <p style={{ color: "red", margin: 0 }}>
          {errorMessage}
        </p>
      )}
    </form>
  );
}