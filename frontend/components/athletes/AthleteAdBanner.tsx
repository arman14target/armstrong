"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Athlete, AthleteLang, AthletePromoSlot } from "@/lib/athletes";
import { getAthlete, pickPromoAthletes } from "@/lib/athletes";
import { withBasePath } from "@/lib/basePath";

interface AthleteAdBannerProps {
  currentSlug: string;
  pageLang: AthleteLang;
  slot: AthletePromoSlot;
}

const STORAGE_PREFIX = "armstrong.athletePromo.v1:";

const memoryPicks = new Map<string, { diet: string; training: string }>();

function persistPicks(
  currentSlug: string,
  picks: { diet: string; training: string },
): void {
  memoryPicks.set(currentSlug, picks);
  try {
    sessionStorage.setItem(
      `${STORAGE_PREFIX}${currentSlug}`,
      JSON.stringify(picks),
    );
  } catch {
    /* private mode / quota */
  }
}

function resolveStoredPicks(
  currentSlug: string,
): { diet: Athlete; training: Athlete } | null {
  const cached = memoryPicks.get(currentSlug);
  if (cached) {
    const diet = getAthlete(cached.diet);
    const training = getAthlete(cached.training);
    if (diet && training && diet.slug !== training.slug) {
      return { diet, training };
    }
  }

  try {
    const raw = sessionStorage.getItem(`${STORAGE_PREFIX}${currentSlug}`);
    if (raw) {
      const parsed = JSON.parse(raw) as { diet?: string; training?: string };
      const diet = parsed.diet ? getAthlete(parsed.diet) : undefined;
      const training = parsed.training
        ? getAthlete(parsed.training)
        : undefined;
      if (
        diet &&
        training &&
        diet.slug !== currentSlug &&
        training.slug !== currentSlug &&
        diet.slug !== training.slug
      ) {
        memoryPicks.set(currentSlug, {
          diet: diet.slug,
          training: training.slug,
        });
        return { diet, training };
      }
    }
  } catch {
    /* ignore */
  }

  const fresh = pickPromoAthletes(currentSlug);
  if (!fresh) {
    return null;
  }

  persistPicks(currentSlug, {
    diet: fresh.diet.slug,
    training: fresh.training.slug,
  });
  return fresh;
}

const copy = {
  en: {
    diet: {
      kicker: "Ad",
      eyebrow: "Another diet plan",
      cta: "See diet →",
    },
    training: {
      kicker: "Ad",
      eyebrow: "Another workout",
      cta: "See workout →",
    },
  },
  de: {
    diet: {
      kicker: "Anzeige",
      eyebrow: "Noch ein Ernährungsplan",
      cta: "Diät ansehen →",
    },
    training: {
      kicker: "Anzeige",
      eyebrow: "Noch ein Trainingsplan",
      cta: "Training ansehen →",
    },
  },
} as const;

export function AthleteAdBanner({
  currentSlug,
  pageLang,
  slot,
}: AthleteAdBannerProps) {
  const [target, setTarget] = useState<Athlete | null>(null);

  useEffect(() => {
    const picks = resolveStoredPicks(currentSlug);
    setTarget(picks ? picks[slot] : null);
  }, [currentSlug, slot]);

  const labels = copy[pageLang][slot];

  if (!target) {
    return (
      <div
        className="athlete-ad athlete-ad--pending"
        aria-hidden
      />
    );
  }

  const teaser =
    slot === "diet" ? target.diet.calories : target.training.split;

  return (
    <aside className="athlete-ad" aria-label={labels.eyebrow}>
      <Link href={`/bodybuilders/${target.slug}/`} className="athlete-ad__link">
        <span className="athlete-ad__kicker">{labels.kicker}</span>
        <Image
          src={withBasePath(target.icon)}
          alt=""
          width={512}
          height={512}
          className="athlete-ad__icon"
        />
        <span className="athlete-ad__body">
          <span className="athlete-ad__eyebrow">{labels.eyebrow}</span>
          <span className="athlete-ad__name">{target.name}</span>
          <span className="athlete-ad__teaser">
            {target.honorific} · {teaser}
          </span>
        </span>
        <span className="athlete-ad__cta">{labels.cta}</span>
      </Link>
    </aside>
  );
}
