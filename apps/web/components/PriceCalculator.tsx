import {
  getPetCostTotals,
  type PetMonthlyCosts,
  type MonthlyCostRange,
} from "@/lib/pet-details";
import Link from "next/link";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const hours = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
});

function formatRange(range: MonthlyCostRange | null | undefined) {
  if (typeof range?.min !== "number" || typeof range.max !== "number") {
    return "Not Provided";
  }

  return `${currency.format(range.min)} – ${currency.format(range.max)}`;
}

function formatWeeklyHours(value: number | null | undefined) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    return "Not Provided";
  }

  return `${hours.format(value)} ${value === 1 ? "hour" : "hours"}/week`;
}

export default function PriceCalculator({
  costs,
  estimatedWeeklyCareHours,
}: {
  costs: PetMonthlyCosts | null | undefined;
  estimatedWeeklyCareHours: number | null;
}) {
  const categories = [
    { label: "Food", range: costs?.food },
    { label: "Basic Care", range: costs?.basicCare },
    { label: "Routine Vet", range: costs?.routineVet },
  ];
  const { monthly, yearly } = getPetCostTotals(costs);

  return (
    <section
      aria-labelledby="monthly-cost-heading"
      className="w-full max-w-md rounded-xl border border-[#E6EDF5] bg-[#F4F8FC] p-5 shadow-sm sm:p-6"
    >
      <h2
        id="monthly-cost-heading"
        className="text-base font-semibold tracking-tight text-slate-900"
      >
        Estimated Monthly Cost
      </h2>
      <dl className="mt-4 space-y-3 text-sm text-slate-600">
        {categories.map(({ label, range }) => (
          <div key={label} className="flex items-center justify-between gap-4">
            <dt>{label}</dt>
            <dd className="text-right font-medium tabular-nums text-slate-800">
              {formatRange(range)}
            </dd>
          </div>
        ))}
      </dl>

      <div className="my-4 border-t border-[#DCE6F0]" />

      <div className="flex items-center justify-between gap-4 text-sm font-semibold text-slate-900">
        <span>Estimated Monthly Total</span>
        <span className="tabular-nums">{formatRange(monthly)}</span>
      </div>
      <div className="mt-2 flex items-center justify-between gap-4 text-sm font-bold text-slate-900">
        <span>Estimated Yearly Total</span>
        <span className="tabular-nums">{formatRange(yearly)}</span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        This is an estimate; actual costs may vary depending on your location.
      </p>

      <div className="my-4 border-t border-[#DCE6F0]" />

      <div className="flex items-center justify-between gap-4 text-sm font-semibold text-slate-900">
        <span>Estimated Care Time / Week</span>
        <span className="tabular-nums">
          {formatWeeklyHours(estimatedWeeklyCareHours)}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        Rough estimate based on the pet’s species, size, age group, and activity
        level.
      </p>


      <div className="mt-6 grid gap-2.5">
        <button
          type="button"
          className="w-full rounded-lg bg-[#3478E5] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2868CF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3478E5]"
        >
          Contact Shelter
        </button>
        <Link
          href="/pets"
          className="flex w-full items-center justify-center rounded-lg border border-[#8EB5F5] bg-white px-4 py-3 text-center text-sm font-semibold text-[#2459B8] transition hover:bg-[#F0F6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3478E5]"
        >
          Back to Browse
        </Link>
      </div>
    </section>
  );
}