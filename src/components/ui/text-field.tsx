"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const inputVariants = cva(
  "w-full rounded-padrao border bg-superficie text-texto placeholder:text-texto-suave transition-colors",
  {
    variants: {
      variant: {
        default: "border-borda",
        error: "border-erro-texto",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-3 text-base",
        lg: "h-12 px-4 text-lg",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> &
  Omit<VariantProps<typeof inputVariants>, "variant"> & {
    /** Texto do <label>: todo campo precisa de um rótulo associado. */
    label: string;
    /** Mensagem de erro; quando presente, o campo assume a variante "error". */
    error?: string;
  };

export function TextField({ label, error, size, className, ...props }: TextFieldProps) {
  // useId gera um id estável entre servidor e cliente (evita erro de hidratação).
  const id = useId();
  const errorId = `${id}-erro`;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-texto">
        {label}
      </label>
      <input
        id={id}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error ? true : undefined}
        className={cn(inputVariants({ variant: error ? "error" : "default", size }), className)}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-sm text-erro-texto">
          {error}
        </p>
      )}
    </div>
  );
}
