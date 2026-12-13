import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Variantes visuais do botão. Exportadas para que um <Link> possa ter a mesma aparência
 * (ex.: `className={buttonVariants({ variant: "secondary" })}`).
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-padrao font-medium no-underline transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primario text-primario-contraste hover:bg-primario-hover",
        secondary: "border border-borda bg-superficie text-texto hover:bg-fundo",
        danger: "bg-perigo text-perigo-contraste hover:bg-perigo-hover",
        ghost: "bg-transparent text-texto hover:bg-primario-suave hover:text-primario-suave-texto",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-4 text-base",
        lg: "h-12 px-6 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
