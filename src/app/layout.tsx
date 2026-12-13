import type { Metadata } from "next";
import type { ReactNode } from "react";
import { THEME_STORAGE_KEY, ThemeProvider } from "@/lib/theme/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avaliação Atitudinal",
  description: "Sistema de registro e consolidação de avaliações atitudinais",
};

/**
 * Script anti-FOUC: roda antes da primeira pintura e aplica data-theme no <html>,
 * evitando o "flash" do tema claro para quem prefere o escuro.
 */
const themeScript = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var t=(s==="light"||s==="dark"||s==="system")?s:"system";if(t==="system"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: o script altera data-theme antes de o React hidratar.
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-fundo font-sans text-texto antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
