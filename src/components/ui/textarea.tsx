import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "bg-surface-950 border-border placeholder:text-zinc-500 focus-visible:border-gold flex min-h-24 w-full rounded-xl border px-3.5 py-3 text-sm text-zinc-200 transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50 resize-y",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
