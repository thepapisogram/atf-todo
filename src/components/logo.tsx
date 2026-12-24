import { CheckIcon } from "./icons";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-10 w-10 rounded-xl" : "h-7 w-7 rounded-lg";
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight text-slate-900">
      <span className={`flex items-center justify-center bg-emerald-600 text-white shadow-sm ${box}`}>
        <CheckIcon className={size === "lg" ? "h-6 w-6" : "h-4 w-4"} />
      </span>
      <span className={size === "lg" ? "text-lg" : ""}>Trailblazers To-Do</span>
    </span>
  );
}
