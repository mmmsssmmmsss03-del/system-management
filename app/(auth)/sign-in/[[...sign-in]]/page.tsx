import { SignIn } from "@clerk/nextjs";
import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="flex gap-4 min-h-screen items-center justify-center">
      <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 rounded-full bg-[#9dbea8]/10 blur-3xl"
          />
      <SignIn 
      fallbackRedirectUrl={'/dashboard'}
      />
      <Link className="py-1 px-16 bg-[#3e3e45] text-white rounded-lg hover:opacity-80 transition-colors duration-300 ml-64" href={'/'}>Go Back to Home</Link>
    </div>
  );
}
