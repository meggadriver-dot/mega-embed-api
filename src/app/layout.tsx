import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MegaEmbed API",
  description: "Central de gerenciamento de APIs e embeds de mídia autorizada.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
