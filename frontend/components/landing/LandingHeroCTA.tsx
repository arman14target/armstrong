"use client";

import { useTranslation } from "react-i18next";
import { CyberButton } from "@/components/ui/CyberButton";
import { cn } from "@/lib/cn";
import { getLandingHero } from "@/lib/landingContent";
import { APP_ROUTE } from "@/lib/routes";

interface LandingHeroCTAProps {
  className?: string;
  centered?: boolean;
}

const appHref = `${APP_ROUTE}/`;
const buttonClass = "min-h-[3.25rem] w-full px-6 text-base sm:w-auto";

export function LandingHeroCTA({ className, centered = false }: LandingHeroCTAProps) {
  const { t } = useTranslation();
  const landingHero = getLandingHero(t);

  return (
    <div className={cn("stack-md max-w-xl", centered && "items-center", className)}>
      <div
        className={cn(
          "flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap",
          centered && "sm:justify-center",
        )}
      >
        <CyberButton href={appHref} variant="magenta" className={buttonClass}>
          {landingHero.cta}
        </CyberButton>
        <CyberButton href={appHref} variant="cyan" className={buttonClass}>
          {landingHero.ctaSecondary}
        </CyberButton>
      </div>
      <p className="text-xs text-dim">{landingHero.ctaHint}</p>
    </div>
  );
}
