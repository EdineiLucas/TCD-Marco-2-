"use client";

import { Button } from "@/components/ui/button";
import { useTheme, type Theme } from "@/lib/theme/theme-provider";

const LABEL: Record<Theme, string> = { light: "Claro", dark: "Escuro", system: "Sistema" };
const ICON: Record<Theme, string> = { light: "☀", dark: "☾", system: "◐" };
const NEXT: Record<Theme, Theme> = { light: "dark", dark: "system", system: "light" };

/** Alterna claro → escuro → sistema. O estado atual também é dito em texto (não só pelo ícone). */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={() => setTheme(NEXT[theme])}
      aria-label={`Tema atual: ${LABEL[theme]}. Clique para alternar.`}
    >
      <span aria-hidden="true">{ICON[theme]}</span>
      <span className="hidden sm:inline" aria-hidden="true">
        {LABEL[theme]}
      </span>
    </Button>
  );
}
