import type { Metadata } from "next";
import { Caveat, Fraunces, Hanken_Grotesk } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

const display = Fraunces({
  variable: "--ff-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});
const body = Hanken_Grotesk({ variable: "--ff-body", subsets: ["latin"] });
const hand = Caveat({ variable: "--ff-hand", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "REBOOT — Learn how you operate",
    template: "%s · REBOOT",
  },
  description:
    "REBOOT is a Student Operating System by Koen Klokgieters: know who you are, understand how you operate, and learn from what your system creates.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
