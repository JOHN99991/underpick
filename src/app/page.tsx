"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/fr");
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F7F5F0] text-[#18181B] p-6 text-center space-y-4">
      <p className="font-editorial text-3xl font-bold">
        UnderPick<span className="text-[#D94E28]">.</span>
      </p>
      <div className="flex gap-3">
        <Link
          href="/fr"
          className="rounded-full bg-[#18181B] px-5 py-2.5 text-xs font-bold text-white"
        >
          Français (FR)
        </Link>
        <Link
          href="/en"
          className="rounded-full border border-[#18181B] px-5 py-2.5 text-xs font-bold text-[#18181B]"
        >
          English (EN)
        </Link>
      </div>
    </div>
  );
}
