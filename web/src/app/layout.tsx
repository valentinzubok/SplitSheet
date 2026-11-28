import type { Metadata } from "next";
import { WalletProvider } from "@/components/WalletProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "SplitSheet",
  description:
    "A payout split nobody edits: the page is frozen on chain, validators read the list, the contract checks it. GenLayer Studio Dev (chain 61997).",
  icons: { icon: `${process.env.NEXT_BASE_PATH || ""}/logo.png` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WalletProvider>{children}</WalletProvider>
      </body>
    </html>
  );
}
