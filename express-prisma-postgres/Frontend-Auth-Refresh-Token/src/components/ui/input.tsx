import type { ComponentProps } from "react";

type InputProps = ComponentProps<"input"> & { label: string };

export function Input({ label, name, ...props }: InputProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
      {label}
      <input
        name={name}
        className="h-10 rounded-lg border border-zinc-300 bg-white px-3 font-normal text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        {...props}
      />
    </label>
  );
}
