import Link from "next/link";

export function AthleteNav() {
  return (
    <header className="blog-nav">
      <Link
        href="/"
        className="font-display text-sm tracking-[3px] text-heading uppercase transition-colors hover:text-cyan"
      >
        Armstrong
      </Link>
      <nav aria-label="Bodybuilders" className="blog-nav__links">
        <Link href="/bodybuilders/" className="blog-nav__link">
          All athletes
        </Link>
        <Link href="/gym-planner/" className="blog-nav__link">
          Gym planner
        </Link>
        <Link href="/app/" className="blog-nav__link">
          App
        </Link>
      </nav>
    </header>
  );
}
