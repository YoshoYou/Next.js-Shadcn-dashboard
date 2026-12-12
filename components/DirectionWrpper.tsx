// components/DirectionWrapper.tsx
"use client";

import { Direction } from "radix-ui";
import { useLocale } from "next-intl";

export default function DirectionWrapper({ children }: { children: React.ReactNode }) {
  const locale = useLocale();
  return (
    <Direction.Provider dir={locale === "ar" ? "rtl" : "ltr"}>
      {children}
    </Direction.Provider>
  );
}