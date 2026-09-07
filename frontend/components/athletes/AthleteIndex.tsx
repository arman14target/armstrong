import Link from "next/link";
import Image from "next/image";
import { AthleteLangJump } from "@/components/athletes/AthleteLangJump";
import {
  athleteIndexFaq,
  ATHLETE_COUNTRIES,
  getAthletesByCountry,
  type Athlete,
  type AthleteLang,
} from "@/lib/athletes";
import { withBasePath } from "@/lib/basePath";

function AthleteCard({
  athlete,
  uiLang,
}: {
  athlete: Athlete;
  uiLang: AthleteLang;
}) {
  const country = ATHLETE_COUNTRIES[athlete.country].name[uiLang];
  const cta = uiLang === "de" ? "Plan ansehen →" : "View plan →";

  return (
    <li>
      <Link href={`/bodybuilders/${athlete.slug}/`} className="athlete-card">
        <Image
          src={withBasePath(athlete.icon)}
          alt={athlete.iconAlt}
          width={512}
          height={512}
          className="athlete-card__icon"
        />
        <span className="athlete-card__body">
          <span className="athlete-card__name">{athlete.name}</span>
          <span className="athlete-card__meta">
            {country} · {athlete.honorific}
          </span>
          <span className="athlete-card__cta">{cta}</span>
        </span>
      </Link>
    </li>
  );
}

export function AthleteIndex() {
  const groups = getAthletesByCountry();
  const englishGroups = groups.filter((group) =>
    group.athletes.some((athlete) => athlete.lang === "en"),
  );
  const germanGroups = groups.filter((group) =>
    group.athletes.some((athlete) => athlete.lang === "de"),
  );

  return (
    <div className="athlete-shell">
      <AthleteLangJump />

      <section className="blog-hero" lang="en" aria-labelledby="athletes-heading">
        <p className="blog-kicker">Country meal logs &amp; gym trackers</p>
        <h1
          id="athletes-heading"
          className="blog-title font-display text-heading"
        >
          Short bodybuilder meal logs by country
        </h1>
        <p className="blog-lead">
          Not generic Olympia copies. Each page is a log you can actually run:
          Coleman’s 6-meal timer, Yates Blood &amp; Guts HIT, Irish IFBB contest
          eating in Dublin hours, Priest arm volume, Cutler meal timing. German
          plans for Arnold, Rühl, Wolf, Schlierkamp, and Tuor sit in the Deutsch
          block below.
        </p>
      </section>

      {englishGroups.map((group) => (
        <section
          key={`en-${group.country.code}`}
          className="athlete-country"
          lang="en"
          aria-labelledby={`country-en-${group.country.code}`}
        >
          <h2
            id={`country-en-${group.country.code}`}
            className="athlete-country__title font-display uppercase"
          >
            {group.country.name.en}
          </h2>
          <ul className="athlete-grid">
            {group.athletes
              .filter((athlete) => athlete.lang === "en")
              .map((athlete) => (
                <AthleteCard key={athlete.slug} athlete={athlete} uiLang="en" />
              ))}
          </ul>
        </section>
      ))}

      <section className="athlete-faq" lang="en" aria-labelledby="athletes-faq-en">
        <h2
          id="athletes-faq-en"
          className="athlete-country__title font-display uppercase"
        >
          FAQ
        </h2>
        <dl className="athlete-faq__list">
          {athleteIndexFaq
            .filter((item) => item.lang === "en")
            .map((item) => (
              <div key={item.question}>
                <dt>{item.question}</dt>
                <dd>{item.answer}</dd>
              </div>
            ))}
        </dl>
      </section>

      <section
        id="deutsch"
        className="athlete-lang-block"
        lang="de"
        aria-labelledby="athletes-heading-de"
      >
        <p className="blog-kicker">Deutsch</p>
        <h2
          id="athletes-heading-de"
          className="blog-title font-display text-heading"
        >
          Ernährungs- und Trainingslogs (DACH)
        </h2>
        <p className="blog-lead">
          Kurze Pläne auf Deutsch: Arnold Doppel-Split zum Eintragen, Rühl
          Schulter-Sätze, Wolf Olympia-Prep-Mahlzeiten, Schlierkamp Masse, Tuor
          Schweiz. Keine 1:1-Profi-Kopie — Kalorien selbst setzen.
        </p>

        {germanGroups.map((group) => (
          <section
            key={`de-${group.country.code}`}
            className="athlete-country"
            aria-labelledby={`country-de-${group.country.code}`}
          >
            <h3
              id={`country-de-${group.country.code}`}
              className="athlete-country__title font-display uppercase"
            >
              {group.country.name.de}
            </h3>
            <ul className="athlete-grid">
              {group.athletes
                .filter((athlete) => athlete.lang === "de")
                .map((athlete) => (
                  <AthleteCard
                    key={athlete.slug}
                    athlete={athlete}
                    uiLang="de"
                  />
                ))}
            </ul>
          </section>
        ))}

        <section className="athlete-faq" aria-labelledby="athletes-faq-de">
          <h3
            id="athletes-faq-de"
            className="athlete-country__title font-display uppercase"
          >
            FAQ
          </h3>
          <dl className="athlete-faq__list">
            {athleteIndexFaq
              .filter((item) => item.lang === "de")
              .map((item) => (
                <div key={item.question}>
                  <dt>{item.question}</dt>
                  <dd>{item.answer}</dd>
                </div>
              ))}
          </dl>
        </section>
      </section>
    </div>
  );
}
