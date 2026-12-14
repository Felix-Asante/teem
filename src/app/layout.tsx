import type { Metadata } from "next";
import { Big_Shoulders, Familjen_Grotesk } from "next/font/google";
import "./globals.css";

// Big Shoulders Display now ships as Big Shoulders with an optical-size axis; large sizes get the display cut automatically.
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  axes: ["opsz"],
});

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Teem",
  description: "One card for every room you walk into.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${familjen.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
