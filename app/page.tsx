import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-16 sm:px-10">
      <h1 className="mt-5 max-w-3xl  text-5xl leading-[1.05] font-medium tracking-tight text-[#1a2e24] sm:text-6xl md:text-7xl">
        Inventory
        <br />
        <span className="text-[#3d7a5f]">Management</span>
      </h1>

      <p className="mt-7 max-w-lg text-base leading-7 text-[#4a5c54] sm:text-lg sm:leading-8">
        Streamline your inventory tracking with our powerful, easy-to-use
        management system. Track products, monitor stock levels, and gain
        valuable insights.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Button
          asChild
          size="lg"
          className="h-12 rounded-full bg-[#2f5d4a] px-7 text-base text-white hover:bg-[#244837]"
        >
          <Link href="/sign-in">
            Sign In
            <ArrowUpRight data-icon="inline-end" className="size-4" />
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="h-12 rounded-full border-[#2f5d4a]/40 bg-transparent px-7 text-base text-[#2f5d4a] hover:bg-[#2f5d4a]/8 hover:text-[#244837]"
        >
          <Link href="#learn-more">Learn More</Link>
        </Button>
      </div>
    </main>
  );
}
