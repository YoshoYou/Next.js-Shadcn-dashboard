"use client";
import { useLocale } from "next-intl";
import { Button } from "./ui/button";
import { usePathname, useRouter } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathName = usePathname();
  const toggleLanguage = () => {
    const nextLocale = locale === "ar" ? "en" : "ar";
    router.replace(pathName, { locale: nextLocale });
  };
  return (
    <Button onClick={toggleLanguage}>{locale === "ar" ? "En" : "Ar"}</Button>
  );
}
