"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/en");
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F6F3EC] text-[#1C1B19] p-6 text-center space-y-4">
      <p className="font-editorial text-3xl font-bold">
        UnderPick<span className="text-[#C65D3B]">.</span>
      </p>
      <div className="flex gap-3">
        <Link
          href="/en"
          className="rounded-full bg-[#1C1B19] px-5 py-2.5 text-xs font-bold text-white"
        >
          English (EN)
        </Link>
        <Link
          href="/fr"
          className="rounded-full border border-[#1C1B19] px-5 py-2.5 text-xs font-bold text-[#1C1B19]"
        >
          Français (FR)
        </Link>
      </div>
    </div>
  );
}
