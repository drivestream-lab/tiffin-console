import type { Metadata } from "next";
import { Providers } from "./providers";
import { t } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: t("common.app.title"),
  description: "{{ cookiecutter.portal_description }}",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-surface-muted text-ink antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
