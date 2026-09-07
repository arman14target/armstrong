import Link from "next/link";
import Image from "next/image";
import { AthleteAdBanner } from "@/components/athletes/AthleteAdBanner";
import type { Athlete } from "@/lib/athletes";
import { ATHLETE_COUNTRIES, athleteBannerPath } from "@/lib/athletes";
import { withBasePath } from "@/lib/basePath";
import type { PostListItem } from "@/lib/posts";

interface AthletePageProps {
  athlete: Athlete;
  related: Athlete[];
  relatedPosts: PostListItem[];
}

export function AthletePage({
  athlete,
  related,
  relatedPosts,
}: AthletePageProps) {
  const country = ATHLETE_COUNTRIES[athlete.country];
  const countryName = country.name[athlete.lang];
  const mealsLabel = athlete.lang === "de" ? "Mahlzeiten" : "Meals";
  const relatedLabel =
    athlete.lang === "de" ? "Weitere Athleten" : "More athlete logs";
  const backLabel =
    athlete.lang === "de" ? "Alle Bodybuilder-Logs" : "All bodybuilder logs";
  const homeLabel = athlete.lang === "de" ? "Start" : "Home";
  const faqLabel = "FAQ";
  const guidesLabel =
    athlete.lang === "de" ? "Passende Guides" : "Matching Armstrong guides";
  const gymPlannerLabel =
    athlete.lang === "de" ? "Gym-Planer öffnen" : "Open gym planner";
  const dietPlannerLabel =
    athlete.lang === "de" ? "Diät-Planer öffnen" : "Open diet planner";

  return (
    <article className="athlete-shell athlete-article" lang={athlete.lang}>
      <nav aria-label="Breadcrumb" className="blog-breadcrumb">
        <ol>
          <li>
            <Link href="/">{homeLabel}</Link>
          </li>
          <li>
            <Link href="/bodybuilders/">{backLabel}</Link>
          </li>
          <li aria-current="page">{athlete.name}</li>
        </ol>
      </nav>

      <div className="athlete-article__banner">
        <Image
          src={withBasePath(athleteBannerPath(athlete))}
          alt={athlete.iconAlt}
          width={1280}
          height={853}
          className="athlete-article__banner-img"
          priority
        />
      </div>

      <header className="athlete-article__header">
        <Image
          src={withBasePath(athlete.icon)}
          alt={athlete.iconAlt}
          width={512}
          height={512}
          className="athlete-article__icon"
          priority
        />
        <div>
          <p className="blog-kicker">
            {countryName} · {athlete.honorific}
          </p>
          <h1 className="blog-title font-display text-heading">
            {athlete.h1}
          </h1>
          <p className="blog-lead">{athlete.summary}</p>
        </div>
      </header>

      <section className="athlete-plan" aria-labelledby="athlete-diet">
        <h2 id="athlete-diet" className="athlete-plan__title">
          {athlete.dietHeading}
        </h2>
        <p>{athlete.diet.intro}</p>
        <dl className="athlete-macros">
          <div>
            <dt>{athlete.lang === "de" ? "Kalorien" : "Calories"}</dt>
            <dd>{athlete.diet.calories}</dd>
          </div>
          <div>
            <dt>Protein</dt>
            <dd>{athlete.diet.protein}</dd>
          </div>
          <div>
            <dt>{athlete.lang === "de" ? "Kohlenhydrate" : "Carbs"}</dt>
            <dd>{athlete.diet.carbs}</dd>
          </div>
          <div>
            <dt>{athlete.lang === "de" ? "Fett" : "Fats"}</dt>
            <dd>{athlete.diet.fats}</dd>
          </div>
        </dl>
        <h3 className="athlete-plan__sub">{mealsLabel}</h3>
        <ul className="athlete-meals">
          {athlete.diet.meals.map((meal) => (
            <li key={meal.name}>
              <strong>{meal.name}.</strong> {meal.items}
            </li>
          ))}
        </ul>
        <p className="athlete-note">{athlete.diet.notes}</p>
      </section>

      <AthleteAdBanner
        currentSlug={athlete.slug}
        pageLang={athlete.lang}
        slot="diet"
      />

      <section className="athlete-plan" aria-labelledby="athlete-training">
        <h2 id="athlete-training" className="athlete-plan__title">
          {athlete.trainingHeading}
        </h2>
        <p>{athlete.training.intro}</p>
        <p className="athlete-split">{athlete.training.split}</p>
        <div className="athlete-days">
          {athlete.training.days.map((day) => (
            <section key={day.name} className="athlete-day">
              <h3 className="athlete-plan__sub">{day.name}</h3>
              <ul>
                {day.exercises.map((exercise) => (
                  <li key={exercise.name}>
                    <span>{exercise.name}</span>
                    <span>{exercise.work}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="athlete-note">{athlete.training.notes}</p>
      </section>

      <AthleteAdBanner
        currentSlug={athlete.slug}
        pageLang={athlete.lang}
        slot="training"
      />

      <section className="athlete-plan" aria-labelledby="athlete-adapt">
        <h2 id="athlete-adapt" className="athlete-plan__title">
          {athlete.adaptHeading}
        </h2>
        <p>{athlete.adapt}</p>
        <p>
          <Link href="/gym-planner/">{gymPlannerLabel}</Link>
          {" · "}
          <Link href="/diet-planner/">{dietPlannerLabel}</Link>
        </p>
      </section>

      {relatedPosts.length > 0 ? (
        <section className="athlete-guides" aria-labelledby="athlete-guides">
          <h2 id="athlete-guides" className="athlete-related__title">
            {guidesLabel}
          </h2>
          <ul className="athlete-guides__list">
            {relatedPosts.map((post) => (
              <li key={post.id}>
                <Link href={`/blog/${post.id}/`}>{post.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="athlete-faq" aria-labelledby="athlete-faq">
        <h2
          id="athlete-faq"
          className="athlete-country__title font-display uppercase"
        >
          {faqLabel}
        </h2>
        <dl className="athlete-faq__list">
          {athlete.faqs.map((item) => (
            <div key={item.question}>
              <dt>{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <aside className="blog-app-cta" aria-label="Armstrong">
        <p className="blog-app-cta__text">{athlete.cta.text}</p>
        <Link href="/gym-planner/" className="blog-app-cta__link">
          {athlete.cta.link}
        </Link>
      </aside>

      <p className="athlete-disclaimer">{athlete.disclaimer}</p>

      {related.length > 0 ? (
        <section className="athlete-related" aria-labelledby="athlete-related">
          <h2 id="athlete-related" className="athlete-related__title">
            {relatedLabel}
          </h2>
          <ul className="athlete-related__list">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/bodybuilders/${item.slug}/`}>
                  <Image
                    src={withBasePath(item.icon)}
                    alt={item.iconAlt}
                    width={72}
                    height={72}
                  />
                  <span>
                    <strong>{item.name}</strong>
                    {item.honorific}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
