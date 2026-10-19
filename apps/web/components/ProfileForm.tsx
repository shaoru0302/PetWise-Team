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
        ? "All fields completed"
        : "Please complete the missing fields";

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch("/api/profile");

        if (!response.ok) return;

        const data = await response.json();

        if (data.profile) {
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
        method: "PATCH",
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
      // for PATCH 200.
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
    <form onSubmit={handleSubmit} className="space-y-6">
      <p className="text-xs text-neutral-500">
        Current state:{" "}
        <strong className="font-medium text-neutral-700">{visualState}</strong>
      </p>

      <div className="space-y-2">
        <label
          htmlFor="schedule"
          className="block text-sm font-semibold text-neutral-800"
        >
          Daily Schedule
        </label>

        <p
          id="schedule-desc"
          className="text-xs leading-5 text-neutral-500"
        >
          How much time are you usually able to spend at home?
        </p>

        <select
          id="schedule"
          aria-describedby="schedule-desc"
          value={schedule}
          disabled={status === "submitting"}
          onChange={(e) => {
            setSchedule(e.target.value);
            handleEdit();
          }}
          className="w-full rounded-xl border border-[#C6DEFA] bg-[#FCF9ED] px-4 py-3 text-sm text-neutral-900 shadow-sm transition hover:border-[#6290B2] focus-visible:border-[#6290B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6290B2] disabled:bg-neutral-100 disabled:text-neutral-500"
        >
          <option value="">Select your schedule</option>
          <option value="Flexible">Flexible</option>
          <option value="Mostly Home">Mostly at home</option>
          <option value="Away 4-8 Hours">Away 4–8 hours</option>
          <option value="Away 8+ Hours">Away 8+ hours</option>
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="budget"
          className="block text-sm font-semibold text-neutral-800"
        >
          Monthly Budget for Pet Care
        </label>

        <p
          id="budget-desc"
          className="text-xs leading-5 text-neutral-500"
        >
          Estimated monthly budget for food, routine care, and other pet expenses.
        </p>

        <select
          id="budget"
          aria-describedby="budget-desc"
          value={budget}
          disabled={status === "submitting"}
          onChange={(e) => {
            setBudget(e.target.value);
            handleEdit();
          }}
          className="w-full rounded-xl border border-[#C6DEFA] bg-[#FCF9ED] px-4 py-3 text-sm text-neutral-900 shadow-sm transition hover:border-[#6290B2] focus-visible:border-[#6290B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6290B2] disabled:bg-neutral-100 disabled:text-neutral-500"
        >
          <option value="">Select your monthly budget</option>
          <option value="50">$50</option>
          <option value="100">$100</option>
          <option value="150">$150</option>
          <option value="200">$200</option>
          <option value="300">$300+</option>
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="livingSpace"
          className="block text-sm font-semibold text-neutral-800"
        >
          Living Space
        </label>

        <p
          id="living-space-desc"
          className="text-xs leading-5 text-neutral-500"
        >
          What type of home do you currently live in?
        </p>

        <select
          id="livingSpace"
          aria-describedby="living-space-desc"
          value={livingSpace}
          disabled={status === "submitting"}
          onChange={(e) => {
            setLivingSpace(e.target.value);
            handleEdit();
          }}
          className="w-full rounded-xl border border-[#C6DEFA] bg-[#FCF9ED] px-4 py-3 text-sm text-neutral-900 shadow-sm transition hover:border-[#6290B2] focus-visible:border-[#6290B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6290B2] disabled:bg-neutral-100 disabled:text-neutral-500"
        >
          <option value="">Select your living space</option>
          <option value="Apartment">Apartment</option>
          <option value="Condo">Condo</option>
          <option value="Small House">Small House</option>
          <option value="Large House">Large House</option>
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="activityLevel"
          className="block text-sm font-semibold text-neutral-800"
        >
          Activity Level
        </label>

        <p
          id="activity-level-desc"
          className="text-xs leading-5 text-neutral-500"
        >
          How active are you in your daily life?
        </p>

        <select
          id="activityLevel"
          aria-describedby="activity-level-desc"
          value={activityLevel}
          disabled={status === "submitting"}
          onChange={(e) => {
            setActivityLevel(e.target.value);
            handleEdit();
          }}
          className="w-full rounded-xl border border-[#C6DEFA] bg-[#FCF9ED] px-4 py-3 text-sm text-neutral-900 shadow-sm transition hover:border-[#6290B2] focus-visible:border-[#6290B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6290B2] disabled:bg-neutral-100 disabled:text-neutral-500"
        >
          <option value="">Select your activity level</option>
          <option value="Low">Low</option>
          <option value="Moderate">Moderate</option>
          <option value="High">High</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={!isComplete || status === "submitting"}
        className="w-full rounded-xl bg-[#3F6F91] px-4 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-[#315A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91] disabled:cursor-not-allowed disabled:bg-[#C6DEFA]"
      >
        {status === "submitting" ? "Saving..." : "Save Profile"}
      </button>

      {status === "success" && (
        <div className="space-y-3">
          <p role="status"
            className="rounded-xl border border-[#C6DEFA] bg-[#C6DEFA]/40 px-4 py-3 text-sm text-[#365d78]"
          >
            Profile saved successfully.
          </p>

          <a
            href="/pets"
            className="inline-flex w-full items-center justify-center rounded-xl border border-[#3F6F91] px-4 py-3 text-base font-semibold text-[#3F6F91] transition hover:bg-[#C6DEFA]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
          >
            View matching pets →
          </a>
        </div>
      )}

      {status === "error" && (
        <p role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}
    </form>
  );
}