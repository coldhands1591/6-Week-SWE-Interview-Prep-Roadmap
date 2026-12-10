"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      toastOptions={{
        classNames: {
          toast:
            "bg-surface-800 border border-gold-border text-zinc-100 rounded-xl shadow-xl font-sans text-sm",
          description: "text-zinc-400",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
