import Link from "next/link";
import { buttonStyles } from "@/ui/button";

// Placeholder until the home page is built (plan M10).
export default function Home() {
  return (
    <main className="flex flex-col items-start gap-8 px-5 py-12 md:px-12">
      <h1 className="font-display text-display-l">teem</h1>
      <Link href="/make/details" className={buttonStyles("primary")}>
        Make your card
      </Link>
    </main>
  );
}
