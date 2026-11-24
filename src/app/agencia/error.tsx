"use client";

import { CircleAlert } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function AgenciaError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <div className="ds-card w-full max-w-md p-6 text-center">
        <CircleAlert className="mx-auto size-10 text-danger" aria-hidden />
        <h2 className="mt-4 text-base font-semibold tracking-[-.01em]">
          Algo deu errado
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Tente novamente. Se o erro persistir, entre em contato com o suporte.
        </p>
        <button
          onClick={reset}
          className={buttonVariants({ variant: "secondary" })}
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );
}