import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#9dbea8]/10 blur-3xl"
          />

      <SignUp />
      <Link className="py-1 px-16 bg-[#3e3e45] text-white rounded-lg hover:opacity-80 transition-colors duration-300 ml-64" href={'/'}>Go Back to Home</Link>
    </div>
  );
}
