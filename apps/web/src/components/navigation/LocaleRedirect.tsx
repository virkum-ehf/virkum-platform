"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Logo } from "@/components/brand/Logo";
import { getPreferredLocale } from "@/i18n/preference";

export function LocaleRedirect() {
  const router = useRouter();

  useEffect(() => {
    const storedLocale = getPreferredLocale() ?? "is";
    const { search, hash } = window.location;
    router.replace(`/${storedLocale}/${search}${hash}`);
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface">
      <Logo height={35} className="day-only animate-pulse motion-reduce:animate-none" />
      <Logo variant="onDark" height={35} className="night-only animate-pulse motion-reduce:animate-none" />
    </div>
  );
}
