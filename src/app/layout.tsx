import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.brand}` },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#e3eeff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
