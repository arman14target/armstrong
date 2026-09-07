export const ATHLETE_COUNTRY_CODES = [
  "US",
  "GB",
  "AU",
  "IE",
  "DE",
  "AT",
  "CH",
] as const;

export type AthleteCountryCode = (typeof ATHLETE_COUNTRY_CODES)[number];
export type AthleteLang = "en" | "de";

export interface AthleteCountryMeta {
  code: AthleteCountryCode;
  slug: string;
  name: { en: string; de: string };
}

export const ATHLETE_COUNTRIES: Record<AthleteCountryCode, AthleteCountryMeta> =
  {
    US: { code: "US", slug: "usa", name: { en: "United States", de: "USA" } },
    GB: {
      code: "GB",
      slug: "uk",
      name: { en: "United Kingdom", de: "Vereinigtes Königreich" },
    },
    AU: {
      code: "AU",
      slug: "australia",
      name: { en: "Australia", de: "Australien" },
    },
    IE: { code: "IE", slug: "ireland", name: { en: "Ireland", de: "Irland" } },
    DE: {
      code: "DE",
      slug: "germany",
      name: { en: "Germany", de: "Deutschland" },
    },
    AT: {
      code: "AT",
      slug: "austria",
      name: { en: "Austria", de: "Österreich" },
    },
    CH: {
      code: "CH",
      slug: "switzerland",
      name: { en: "Switzerland", de: "Schweiz" },
    },
  };

export interface AthleteMeal {
  name: string;
  items: string;
}

export interface AthleteExercise {
  name: string;
  work: string;
}

export interface AthleteTrainingDay {
  name: string;
  exercises: AthleteExercise[];
}

export interface AthleteFaq {
  question: string;
  answer: string;
}

export interface Athlete {
  slug: string;
  name: string;
  country: AthleteCountryCode;
  lang: AthleteLang;
  honorific: string;
  seoTitle: string;
  description: string;
  keywords: string[];
  h1: string;
  dietHeading: string;
  trainingHeading: string;
  adaptHeading: string;
  adapt: string;
  iconAlt: string;
  relatedPostIds: string[];
  faqs: AthleteFaq[];
  summary: string;
  icon: string;
  diet: {
    intro: string;
    calories: string;
    protein: string;
    carbs: string;
    fats: string;
    meals: AthleteMeal[];
    notes: string;
  };
  training: {
    intro: string;
    split: string;
    days: AthleteTrainingDay[];
    notes: string;
  };
  cta: { text: string; link: string };
  disclaimer: string;
}

export const ATHLETE_UPDATED = "2026-09-07";

export const athletes: Athlete[] = [
  {
    slug: "ronnie-coleman",
    name: "Ronnie Coleman",
    country: "US",
    lang: "en",
    honorific: "8× Mr. Olympia",
    seoTitle: "Ronnie Coleman 6-Meal Log and Heavy Split (How to Track It)",
    description:
      "Six-meal Ronnie Coleman day (rice, chicken, 5,500–6,500 kcal off-season) plus a 6-day heavy split written as a gym log — not a 2-hour Olympia copy.",
    keywords: [
      "Ronnie Coleman 6 meal day",
      "how to log Ronnie Coleman workout",
      "Ronnie Coleman rice chicken meals",
      "high volume split workout log",
      "Dallas Metroplex bodybuilder split",
      "track heavy squat and deadlift sessions",
    ],
    h1: "Ronnie Coleman 6-meal log and heavy split (short gym-tracker version)",
    dietHeading: "Ronnie Coleman 6-meal day (rice, chicken, timer)",
    trainingHeading: "Heavy 6-day split to log — not a 2-hour Olympia session",
    adaptHeading: "How to log a Coleman-style split without 6,500 kcal",
    adapt:
      "Keep the meal clock and the compound order. Cut session length, drop junk volume, and log working sets. Protein first — then add rice around training days, not all day.",
    iconAlt:
      "Illustrated icon of Ronnie Coleman for his 6-meal plan and heavy split log",
    relatedPostIds: [
      "how-to-track-gym-workouts-effectively",
      "progressive-overload-explained",
      "best-high-protein-foods-muscle-growth",
      "top-20-gyms-dallas",
    ],
    faqs: [
      {
        question: "How many meals did Ronnie Coleman eat per day?",
        answer:
          "Six feedings, about every 2–3 hours. Chicken, rice, beef, eggs, and a shake. Off-season added extra rice in the same slots — not extra meals. Log meal times, not a 6,500 kcal target, unless you actually train like a pro.",
      },
      {
        question: "Can beginners copy Ronnie Coleman’s workout volume?",
        answer:
          "No. His sessions ran 90–120 minutes with brutal compounds. Copy the exercise order, 3–4 working sets, and rest days. Track squat, deadlift, and press in a workout log instead of chasing his plates.",
      },
      {
        question: "What should I log from a Coleman-style chest and back day?",
        answer:
          "Log exercise, weight, reps, and rest. Progress the first compound each week. Skip forced reps until the log shows you hit the top of the rep range clean. See our gym tracking guide for the exact fields.",
      },
    ],
    summary:
      "Arlington, Texas. Eight Olympia titles (1998–2005). Known for brutal heavy compounds and a huge off-season appetite.",
    icon: "/images/athletes/ronnie-coleman.jpg",
    diet: {
      intro:
        "Off-season he ate often and ate a lot. Contest weeks cut carbs and junk, not meal count.",
      calories: "5,500–6,500 kcal off-season · ~4,000 contest",
      protein: "250–300 g",
      carbs: "600–800 g off-season",
      fats: "60–90 g",
      meals: [
        {
          name: "Meal 1",
          items: "Egg whites, whole eggs, oatmeal or grits, banana",
        },
        {
          name: "Meal 2",
          items: "Chicken breast, rice, vegetables",
        },
        {
          name: "Meal 3",
          items: "Lean beef, baked potato or rice",
        },
        {
          name: "Meal 4",
          items: "Chicken or turkey, rice, greens",
        },
        {
          name: "Meal 5",
          items: "Fish or steak, rice, salad",
        },
        {
          name: "Meal 6",
          items: "Protein shake, peanut butter, optional oats",
        },
      ],
      notes:
        "Same meal clock every 2–3 hours. Rice and chicken were the default. Off-season added extra rice, not extra meal slots.",
    },
    training: {
      intro:
        "High volume, 90–120 minutes, heavy compounds first. Six training days, one rest.",
      split: "Bro split · 6 days",
      days: [
        {
          name: "Day 1 — Back",
          exercises: [
            { name: "Deadlift", work: "4 × 6–10" },
            { name: "Barbell row", work: "4 × 8–12" },
            { name: "T-bar row", work: "3 × 8–12" },
            { name: "Lat pulldown", work: "3 × 10–12" },
          ],
        },
        {
          name: "Day 2 — Legs",
          exercises: [
            { name: "Squat", work: "5 × 6–12" },
            { name: "Leg press", work: "4 × 10–15" },
            { name: "Lunges", work: "3 × 10" },
            { name: "Leg curl", work: "3 × 10–15" },
          ],
        },
        {
          name: "Day 3 — Chest / shoulders",
          exercises: [
            { name: "Bench press", work: "4 × 8–12" },
            { name: "Incline press", work: "4 × 8–12" },
            { name: "Military press", work: "4 × 8–12" },
            { name: "Lateral raise", work: "3 × 12–15" },
          ],
        },
        {
          name: "Day 4 — Arms",
          exercises: [
            { name: "Barbell curl", work: "4 × 8–12" },
            { name: "Skull crusher", work: "4 × 8–12" },
            { name: "Hammer curl", work: "3 × 10–12" },
            { name: "Dip or pushdown", work: "3 × 10–15" },
          ],
        },
      ],
      notes:
        "He rotated a second back/legs pass later in the week. Warm up, then pile plates. Not a beginner template.",
    },
    cta: {
      text: "Build a plan that fits you in Armstrong →",
      link: "Open the gym planner",
    },
    disclaimer:
      "Simplified from widely published interviews. Not official, not medical advice, not a beginner diet. Extreme contest-era volume.",
  },
  {
    slug: "jay-cutler",
    name: "Jay Cutler",
    country: "US",
    lang: "en",
    honorific: "4× Mr. Olympia",
    seoTitle: "Jay Cutler Meal-Timer Diet and Two-a-Day Log (Short)",
    description:
      "Jay Cutler ate on a clock (6–8 feedings, carbs around training). Here is the timer, macros, and a high-volume split you can log — without two gym sessions.",
    keywords: [
      "Jay Cutler meal every 2 hours",
      "Jay Cutler carb timing around workout",
      "how to log Jay Cutler split",
      "two a day workout scaled down",
      "high volume body part split log",
    ],
    h1: "Jay Cutler meal-timer diet and high-volume split (log version)",
    dietHeading: "Jay Cutler meal timer — protein every sitting, carbs around the session",
    trainingHeading: "High-volume body-part split to log (one session, not two)",
    adaptHeading: "How to run Cutler meal timing without two-a-days",
    adapt:
      "Keep the timer and post-workout carbs. Train once. Log incline press, squat, and rows. If a sitting is late, do not stack two meals — slide the clock.",
    iconAlt:
      "Illustrated icon of Jay Cutler for his meal-timer diet and volume-split log",
    relatedPostIds: [
      "bodybuilding-meal-plan-macros-guide",
      "how-much-protein-per-day",
      "how-to-track-gym-workouts-effectively",
    ],
    faqs: [
      {
        question: "How often did Jay Cutler eat?",
        answer:
          "On a timer: six to eight feedings, protein at every sitting, extra carbs before and after training. Copy the clock, not the 5,000+ kcal, unless your log shows you are already huge and recovering.",
      },
      {
        question: "Did Jay Cutler train twice a day?",
        answer:
          "Sometimes. You should not. Run the same body-part order in one 60-minute session. Log sets. Drop the second session until sleep and joints are boringly fine.",
      },
      {
        question: "How do I set macros if I like Cutler’s meal structure?",
        answer:
          "Fix protein from body weight first, then place carbs around the workout. Use a macro guide or diet planner so the timer serves your calories — not Olympia calories.",
      },
    ],
    summary:
      "Massachusetts. Four Olympia titles (2006, 2007, 2009, 2010). Famous for two-a-days and a clockwork meal schedule.",
    icon: "/images/athletes/jay-cutler.jpg",
    diet: {
      intro:
        "Eat on a timer. High carbs around training. Protein at every sitting.",
      calories: "4,500–5,500 kcal · more in off-season",
      protein: "250–300+ g",
      carbs: "500–700 g",
      fats: "50–80 g",
      meals: [
        {
          name: "Meal 1",
          items: "Egg whites, oats, berries",
        },
        {
          name: "Meal 2",
          items: "Turkey or chicken, rice, vegetables",
        },
        {
          name: "Pre-workout",
          items: "Chicken, rice or cream of rice",
        },
        {
          name: "Post-workout",
          items: "Whey shake, banana or cream of rice",
        },
        {
          name: "Meal 5",
          items: "Steak or fish, potato, greens",
        },
        {
          name: "Meal 6",
          items: "Casein or cottage cheese, almonds",
        },
      ],
      notes:
        "He often ran 6–8 feedings. Contest phase dropped fats and late carbs first, not protein.",
    },
    training: {
      intro:
        "High volume, body-part split, sometimes morning and evening sessions.",
      split: "Body-part split · 5–6 days",
      days: [
        {
          name: "Day 1 — Chest",
          exercises: [
            { name: "Incline press", work: "4 × 8–12" },
            { name: "Flat press", work: "4 × 8–12" },
            { name: "Flye", work: "3 × 10–15" },
            { name: "Dip", work: "3 × 10" },
          ],
        },
        {
          name: "Day 2 — Back",
          exercises: [
            { name: "Deadlift or rack pull", work: "3 × 6–10" },
            { name: "Barbell row", work: "4 × 8–12" },
            { name: "Pulldown", work: "4 × 10–12" },
            { name: "Seated row", work: "3 × 10–12" },
          ],
        },
        {
          name: "Day 3 — Legs",
          exercises: [
            { name: "Squat", work: "4 × 8–12" },
            { name: "Leg press", work: "4 × 10–15" },
            { name: "Leg extension", work: "3 × 12–15" },
            { name: "Lying curl", work: "3 × 10–15" },
          ],
        },
        {
          name: "Day 4 — Shoulders / arms",
          exercises: [
            { name: "Overhead press", work: "4 × 8–12" },
            { name: "Lateral raise", work: "4 × 12–15" },
            { name: "Curl superset", work: "3 × 10–12" },
            { name: "Pushdown superset", work: "3 × 10–12" },
          ],
        },
      ],
      notes:
        "Quality reps over max singles. Extra arm work on a fifth day if recovery allowed.",
    },
    cta: {
      text: "Build a plan that fits you in Armstrong →",
      link: "Open the gym planner",
    },
    disclaimer:
      "Simplified from widely published interviews. Not official, not medical advice. Pro-level volume.",
  },
  {
    slug: "dorian-yates",
    name: "Dorian Yates",
    country: "GB",
    lang: "en",
    honorific: "6× Mr. Olympia",
    seoTitle: "Dorian Yates Blood & Guts 4-Day HIT Log (One Working Set)",
    description:
      "Birmingham HIT: warm-ups then one working set to failure. Four-day Blood & Guts log plus high-protein meals — written for a gym tracker, not Temple Gym volume.",
    keywords: [
      "Blood and Guts 4 day log",
      "Dorian Yates one working set to failure",
      "HIT workout log UK",
      "Birmingham bodybuilder split",
      "how to track rest-pause sets",
    ],
    h1: "Dorian Yates Blood & Guts — 4-day HIT log (one working set)",
    dietHeading: "High-protein Yates meals around one hard session",
    trainingHeading: "Blood & Guts 4-day HIT: warm-up, then one set to failure",
    adaptHeading: "How to log HIT without wrecking recovery",
    adapt:
      "Write the working set in the log: load, reps, rest-pause or drop. If the set was not truly all-out, the method is just low volume. Rest days stay rest days. Busy lifters can use this 4-day grid instead of six-day PPL.",
    iconAlt:
      "Illustrated icon of Dorian Yates for the Blood & Guts HIT workout log",
    relatedPostIds: [
      "progressive-overload-explained",
      "how-to-track-gym-workouts-effectively",
      "three-day-gym-workout-busy-professionals",
      "top-20-gyms-london",
    ],
    faqs: [
      {
        question: "What is a Blood & Guts working set?",
        answer:
          "Warm-up sets, then one all-out set — often with a forced rep, rest-pause, or drop. Log only that working set as the progress number. If you stop with reps in reserve, you are not running HIT.",
      },
      {
        question: "How many days per week did Dorian Yates train?",
        answer:
          "Four hard days with rest between them. Chest/biceps, back, shoulders/triceps, legs. Not a daily bro split. The rest days are the program.",
      },
      {
        question: "Is Yates HIT better than push-pull-legs for a UK gym?",
        answer:
          "HIT wins if you have 45 minutes and can push one set honestly. PPL wins if you like more sets and a London peak-hour rotation. Log either — do not mix both in one week.",
      },
    ],
    summary:
      "Birmingham, England. Six Olympia titles (1992–1997). Blood & Guts HIT: few sets, all-out intensity.",
    icon: "/images/athletes/dorian-yates.jpg",
    diet: {
      intro:
        "High protein, controlled carbs, little junk. Meal timing around the one hard session of the day.",
      calories: "~3,500–4,500 kcal",
      protein: "250–300 g",
      carbs: "300–450 g",
      fats: "50–70 g",
      meals: [
        {
          name: "Meal 1",
          items: "Eggs, oats, fruit",
        },
        {
          name: "Meal 2",
          items: "Chicken, rice, vegetables",
        },
        {
          name: "Pre-workout",
          items: "Lean meat, rice or potato",
        },
        {
          name: "Post-workout",
          items: "Whey, banana or rice",
        },
        {
          name: "Meal 5",
          items: "Fish or beef, vegetables, small carbs",
        },
        {
          name: "Meal 6",
          items: "Casein or cottage cheese",
        },
      ],
      notes:
        "He kept protein high year-round. Carbs rose on training days and fell when fat loss was the job.",
    },
    training: {
      intro:
        "Warm-up sets, then one working set to failure. Forced reps, rest-pause, or a drop set. Then stop.",
      split: "HIT · 4 days",
      days: [
        {
          name: "Day 1 — Chest / biceps",
          exercises: [
            { name: "Incline press", work: "1 work set to failure" },
            { name: "Machine press", work: "1 work set" },
            { name: "Flye", work: "1 work set" },
            { name: "Barbell curl", work: "1 work set" },
          ],
        },
        {
          name: "Day 2 — Back",
          exercises: [
            { name: "Nautilus pullover", work: "1 work set" },
            { name: "Hammer strength row", work: "1 work set" },
            { name: "Deadlift", work: "1 work set" },
            { name: "Hyperextension", work: "1 work set" },
          ],
        },
        {
          name: "Day 3 — Shoulders / triceps",
          exercises: [
            { name: "Smith press", work: "1 work set" },
            { name: "Lateral raise", work: "1 work set" },
            { name: "Rear delt", work: "1 work set" },
            { name: "Pushdown / dip", work: "1 work set" },
          ],
        },
        {
          name: "Day 4 — Legs",
          exercises: [
            { name: "Hack or leg press", work: "1 work set" },
            { name: "Leg extension", work: "1 work set" },
            { name: "Leg curl", work: "1 work set" },
            { name: "Stiff-leg deadlift", work: "1 work set" },
          ],
        },
      ],
      notes:
        "Rest days between sessions. If the working set is not truly all-out, the whole method fails. Not a volume program.",
    },
    cta: {
      text: "Build a plan that fits you in Armstrong →",
      link: "Open the gym planner",
    },
    disclaimer:
      "Simplified from widely published Blood & Guts material. Not official, not medical advice. HIT to failure is advanced.",
  },
  {
    slug: "lee-priest",
    name: "Lee Priest",
    country: "AU",
    lang: "en",
    honorific: "IFBB Pro · Australia",
    seoTitle: "Lee Priest Arm-Day Volume and Simple Meal Log (Australia)",
    description:
      "Lee Priest high-volume arm day plus a no-drama meal pattern from Newcastle, Australia. Short-lifter volume you can log — not a full IFBB off-season.",
    keywords: [
      "Lee Priest arm day high volume",
      "short lifter bodybuilding split",
      "Lee Priest meal plan simple",
      "Australian IFBB workout log",
      "Sydney gym high volume arms",
    ],
    h1: "Lee Priest arm-day volume and simple meals (short-lifter log)",
    dietHeading: "Lee Priest meals: protein first, normal food allowed",
    trainingHeading: "High-volume arm day and body-part split to log",
    adaptHeading: "How to steal Priest arm volume without 20 junk sets",
    adapt:
      "Keep full range and short rest on arms. Cap other days at 12–16 hard sets. Log curl and extension load weekly. Shorter lifters often need more arm frequency — not more chest volume.",
    iconAlt:
      "Illustrated icon of Lee Priest for his high-volume arm-day workout log",
    relatedPostIds: [
      "best-high-protein-foods-muscle-growth",
      "how-to-track-gym-workouts-effectively",
      "creatine-benefits-and-side-effects",
      "top-20-gyms-sydney",
    ],
    faqs: [
      {
        question: "Why is Lee Priest’s arm training useful for shorter lifters?",
        answer:
          "He built huge arms with high volume and strict range, not just long-limb compounds. Log extra curl and triceps work after a normal push/pull day, or give arms their own session once a week.",
      },
      {
        question: "Did Lee Priest eat clean only?",
        answer:
          "No. Protein stayed high; off-season food was less precious. Contest prep tightened portions. Hit protein from meat, eggs, and dairy first — see high-protein food lists if you need swaps in Australia.",
      },
      {
        question: "How do I log an arm day so it actually grows?",
        answer:
          "Same exercises each week. Track the top set of barbell curl and skull crushers. Add a rep or 1–2 kg when you hit the top of the range. Creatine and sleep help more than another cable variation.",
      },
    ],
    summary:
      "Newcastle, Australia. IFBB Pro famous for cartoon-level arms and a high-volume, old-school split.",
    icon: "/images/athletes/lee-priest.jpg",
    diet: {
      intro:
        "Eat enough to grow, keep protein high, and don’t overcomplicate food. He was open about liking normal meals too.",
      calories: "~4,000–5,000 kcal off-season",
      protein: "220–280 g",
      carbs: "400–600 g",
      fats: "60–90 g",
      meals: [
        {
          name: "Meal 1",
          items: "Eggs, toast or oats, fruit",
        },
        {
          name: "Meal 2",
          items: "Chicken, rice, vegetables",
        },
        {
          name: "Meal 3",
          items: "Beef mince or steak, potato",
        },
        {
          name: "Meal 4",
          items: "Tuna or chicken, rice",
        },
        {
          name: "Meal 5",
          items: "Protein shake, peanut butter",
        },
        {
          name: "Meal 6",
          items: "Cottage cheese or leftover meat",
        },
      ],
      notes:
        "Contest prep tightened portions. Off-season he still hit protein first, then filled carbs around training.",
    },
    training: {
      intro:
        "Body-part split with extra arm volume. Lots of sets, full range, pumps over ego maxes.",
      split: "Bro split · 5–6 days",
      days: [
        {
          name: "Day 1 — Chest",
          exercises: [
            { name: "Incline press", work: "4 × 8–12" },
            { name: "Flat press", work: "4 × 8–12" },
            { name: "Flye", work: "3 × 10–15" },
            { name: "Dip", work: "3 × 10–12" },
          ],
        },
        {
          name: "Day 2 — Back",
          exercises: [
            { name: "Deadlift or row", work: "4 × 8–12" },
            { name: "Pulldown", work: "4 × 10–12" },
            { name: "Seated row", work: "3 × 10–12" },
            { name: "Straight-arm pulldown", work: "3 × 12–15" },
          ],
        },
        {
          name: "Day 3 — Legs",
          exercises: [
            { name: "Squat", work: "4 × 8–12" },
            { name: "Leg press", work: "4 × 10–15" },
            { name: "Leg extension", work: "3 × 12–15" },
            { name: "Leg curl", work: "3 × 10–15" },
          ],
        },
        {
          name: "Day 4 — Arms / shoulders",
          exercises: [
            { name: "Barbell curl", work: "5 × 8–12" },
            { name: "Skull crusher", work: "5 × 8–12" },
            { name: "Overhead press", work: "4 × 8–12" },
            { name: "Lateral raise", work: "4 × 12–15" },
          ],
        },
      ],
      notes:
        "Arms got a dedicated day plus extras. Short rest, strict form, lots of blood in the muscle.",
    },
    cta: {
      text: "Build a plan that fits you in Armstrong →",
      link: "Open the gym planner",
    },
    disclaimer:
      "Simplified from widely published interviews. Not official, not medical advice.",
  },
  {
    slug: "john-quinn",
    name: "John Quinn",
    country: "IE",
    lang: "en",
    honorific: "IFBB Pro · Ireland",
    seoTitle: "John Quinn Irish IFBB Contest Diet and Dublin Gym Split",
    description:
      "Dublin IFBB Pro John Quinn: high-protein contest meals and a 5-day split written for Irish gym hours — not a leaked Olympia sheet.",
    keywords: [
      "Irish IFBB pro contest diet",
      "John Quinn Dublin bodybuilder",
      "Ireland contest prep meal log",
      "Dublin gym bodybuilding split",
      "Irish bodybuilder high protein meals",
    ],
    h1: "John Quinn Irish IFBB contest diet and 5-day Dublin split",
    dietHeading: "Irish contest-style meals: lean protein, carbs around training",
    trainingHeading: "5-day IFBB-style split you can run in a Dublin gym",
    adaptHeading: "How to run a Quinn-style prep log in Ireland",
    adapt:
      "Use the protein-first contest template, then set calories from your own stats. Dublin peak hours are busy — log compounds first. Pair this with a local gym so the split survives Luas delays.",
    iconAlt:
      "Illustrated icon of John Quinn for the Irish IFBB contest diet and split log",
    relatedPostIds: [
      "top-20-gyms-dublin",
      "bodybuilding-meal-plan-macros-guide",
      "how-much-protein-per-day",
      "how-to-track-gym-workouts-effectively",
    ],
    faqs: [
      {
        question: "Is there a published John Quinn meal-by-meal contest sheet?",
        answer:
          "Not a reliable public spreadsheet. This page is an IFBB-style Irish template: lean protein repeats, carbs around the session, fats modest. Set calories with a planner — do not copy a 90 kg pro if you train 3 days in Dublin.",
      },
      {
        question: "What split works in a typical Dublin gym?",
        answer:
          "Push, pull, legs, then a shorter shoulders/arms day. Hit racks early or late. Log compounds before cables so peak-hour crowding does not kill the session.",
      },
      {
        question: "How much protein for an Irish contest-style cut?",
        answer:
          "Most lifters do well at about 0.8–1 g per pound of body weight. Quinn’s template sits in the 200–250 g band because contest bodies are heavier. Scale to you, then track daily protein first.",
      },
    ],
    summary:
      "Dublin. Ireland’s notable IFBB Pro. Classic European contest look: tight waist, full muscle, high-protein prep.",
    icon: "/images/athletes/john-quinn.jpg",
    diet: {
      intro:
        "Pro contest eating: lean protein on repeat, carbs around training, fats kept modest.",
      calories: "~3,200–4,200 kcal (prep lower)",
      protein: "200–250 g",
      carbs: "250–400 g",
      fats: "50–70 g",
      meals: [
        {
          name: "Meal 1",
          items: "Eggs, oats",
        },
        {
          name: "Meal 2",
          items: "Chicken, rice, greens",
        },
        {
          name: "Meal 3",
          items: "Turkey or white fish, potato",
        },
        {
          name: "Meal 4",
          items: "Whey, banana or rice cakes",
        },
        {
          name: "Meal 5",
          items: "Lean beef or fish, vegetables",
        },
        {
          name: "Meal 6",
          items: "Casein or cottage cheese",
        },
      ],
      notes:
        "Public detail is thinner than Olympia stars. This is a short IFBB-style template, not a leaked contest sheet.",
    },
    training: {
      intro:
        "Body-part split, compounds first, isolation after. Four to five hard sessions.",
      split: "Body-part split · 5 days",
      days: [
        {
          name: "Day 1 — Push",
          exercises: [
            { name: "Bench press", work: "4 × 8–12" },
            { name: "Overhead press", work: "4 × 8–12" },
            { name: "Incline press", work: "3 × 10–12" },
            { name: "Lateral raise", work: "3 × 12–15" },
          ],
        },
        {
          name: "Day 2 — Pull",
          exercises: [
            { name: "Barbell row", work: "4 × 8–12" },
            { name: "Pulldown", work: "4 × 8–12" },
            { name: "Seated row", work: "3 × 10–12" },
            { name: "Curl", work: "3 × 10–12" },
          ],
        },
        {
          name: "Day 3 — Legs",
          exercises: [
            { name: "Squat", work: "4 × 8–12" },
            { name: "Leg press", work: "4 × 10–15" },
            { name: "Lunge", work: "3 × 10" },
            { name: "Leg curl", work: "3 × 10–12" },
          ],
        },
        {
          name: "Day 4 — Shoulders / arms",
          exercises: [
            { name: "Overhead press", work: "3 × 8–12" },
            { name: "Lateral raise", work: "4 × 12–15" },
            { name: "Curl", work: "3 × 10–12" },
            { name: "Pushdown", work: "3 × 10–12" },
          ],
        },
      ],
      notes:
        "Rest when the waist and sleep say so. Track sets in Armstrong instead of copying pro volume blindly.",
    },
    cta: {
      text: "Build a plan that fits you in Armstrong →",
      link: "Open the gym planner",
    },
    disclaimer:
      "Simplified IFBB-style summary. Not official, not medical advice.",
  },
  {
    slug: "arnold-schwarzenegger",
    name: "Arnold Schwarzenegger",
    country: "AT",
    lang: "de",
    honorific: "7× Mr. Olympia",
    seoTitle: "Arnold Doppel-Split 6 Tage — Mahlzeitenliste zum Loggen",
    description:
      "Goldene Ära kurz: Arnold-Mahlzeiten (Eier, Fleisch, Reis) und 6-Tage-Doppel-Split als Logbuch — nicht 20 Sätze pro Muskel kopieren.",
    keywords: [
      "Arnold Doppel-Split 6 Tage Logbuch",
      "Arnold Mahlzeitenliste Goldene Ära",
      "Brust Rücken gleicher Tag Sätze",
      "Österreich Bodybuilder Trainingslog",
      "Volumen-Split anpassen Anfänger",
    ],
    h1: "Arnold Schwarzenegger: Doppel-Split und Mahlzeitenliste (Logbuch)",
    dietHeading: "Arnold-Mahlzeiten Goldene Ära — Eier, Fleisch, Reis, oft essen",
    trainingHeading: "6-Tage-Doppel-Split: Brust/Rücken, Schulter/Arme, Beine",
    adaptHeading: "So loggst du Arnold-Volumen ohne zwei Einheiten am Tag",
    adapt:
      "Eine Einheit statt zwei. Gleiche Reihenfolge, halb so viele Sätze. Bank, Rudern, Kniebeuge wöchentlich steigern. Protein hoch, Kalorien aus deinem Rechner — nicht aus Pumping Iron.",
    iconAlt:
      "Illustriertes Icon von Arnold Schwarzenegger für Doppel-Split und Mahlzeitenliste",
    relatedPostIds: [
      "how-to-track-gym-workouts-effectively",
      "push-pull-legs-routine-for-beginners",
      "progressive-overload-explained",
    ],
    faqs: [
      {
        question: "Was ist Arnolds Doppel-Split in kurz?",
        answer:
          "Oft zwei Einheiten am Tag in der Wettkampfphase: z. B. Brust/Rücken morgens, extra Isolation abends. Fürs Logbuch: dieselbe Muskel-Paarung, eine Session, 3–4 Arbeitssätze. Die 20-Satz-Tage nicht 1:1 kopieren.",
      },
      {
        question: "Welche Mahlzeiten aß Arnold in der Goldenen Ära?",
        answer:
          "Eier, Fleisch, Milchprodukte, Reis, Kartoffel — häufig, nicht kompliziert. Kein Makro-App-Zwang. Wer heute loggt, setzt erst Protein und Kalorien, dann die gleiche Lebensmittel-Liste.",
      },
      {
        question: "Ist der 6-Tage-Split für Anfänger?",
        answer:
          "Nein als Kopie. Anfänger: 3–4 Tage, volle Pause, Sätze zählen. Der Goldene-Ära-Split ist ein Muster für Muskel-Paare, kein Pflichtprogramm.",
      },
    ],
    summary:
      "Thal, Österreich. Sieben Olympia-Titel. Hohes Volumen, oft zwei Einheiten am Tag, Brust und Rücken zusammen.",
    icon: "/images/athletes/arnold-schwarzenegger.jpg",
    diet: {
      intro:
        "Oft essen, viel Protein, Kohlenhydrate ums Training. Keine komplizierte Makro-App — Teller voll, dann trainieren.",
      calories: "ca. 4.000–5.000+ kcal in der Massephase",
      protein: "200–250+ g",
      carbs: "400–600 g",
      fats: "70–100 g",
      meals: [
        {
          name: "Mahlzeit 1",
          items: "Eier, Speck oder Schinken, Toast oder Hafer",
        },
        {
          name: "Mahlzeit 2",
          items: "Steak oder Hähnchen, Reis oder Kartoffel",
        },
        {
          name: "Mahlzeit 3",
          items: "Hähnchen, Reis, Gemüse",
        },
        {
          name: "Mahlzeit 4",
          items: "Fisch oder Rind, Kartoffel, Salat",
        },
        {
          name: "Mahlzeit 5",
          items: "Quark oder Protein, Nüsse",
        },
      ],
      notes:
        "Öffentlich bekannt: Eier, Fleisch, Milchprodukte, Reis. Wettkampfwochen weniger Fett und Naschen, nicht weniger Mahlzeiten.",
    },
    training: {
      intro:
        "Sechs Tage, oft Doppel-Split (Vormittag + Abend). Sehr viele Sätze, Gegenspieler an einem Tag.",
      split: "Volumen-Split · 6 Tage",
      days: [
        {
          name: "Tag 1 — Brust / Rücken",
          exercises: [
            { name: "Bankdrücken", work: "5 × 6–10" },
            { name: "Schrägbank", work: "5 × 8–12" },
            { name: "Klimmzüge / Lat", work: "5 × 8–12" },
            { name: "Rudern", work: "5 × 8–12" },
          ],
        },
        {
          name: "Tag 2 — Schulter / Arme",
          exercises: [
            { name: "Schulterdrücken", work: "5 × 6–10" },
            { name: "Seitheben", work: "5 × 10–15" },
            { name: "Bizepscurl", work: "5 × 8–12" },
            { name: "Trizepsdrücken", work: "5 × 8–12" },
          ],
        },
        {
          name: "Tag 3 — Beine / Waden",
          exercises: [
            { name: "Kniebeuge", work: "5 × 6–12" },
            { name: "Beinpresse", work: "4 × 10–15" },
            { name: "Beinbeuger", work: "4 × 10–15" },
            { name: "Wadenheben", work: "5 × 10–15" },
          ],
        },
        {
          name: "Tag 4 — Brust / Rücken (2)",
          exercises: [
            { name: "Bankdrücken", work: "5 × 8–12" },
            { name: "Fliegende", work: "4 × 10–12" },
            { name: "Rudern", work: "5 × 8–12" },
            { name: "Kreuzheben leicht", work: "3 × 6–10" },
          ],
        },
      ],
      notes:
        "Gleiche Reihenfolge wiederholt sich Do–Sa. Anfänger kopieren nicht 20+ Sätze pro Muskel. Intensität hoch, Pausen kurz.",
    },
    cta: {
      text: "Eigenen Plan in Armstrong bauen →",
      link: "Gym-Planer öffnen",
    },
    disclaimer:
      "Vereinfachte Zusammenfassung aus öffentlich bekannten Quellen. Kein offizieller Plan, keine medizinische Beratung. Extremes Wettkampfvolumen.",
  },
  {
    slug: "markus-ruehl",
    name: "Markus Rühl",
    country: "DE",
    lang: "de",
    honorific: "IFBB Pro · Deutschland",
    seoTitle: "Markus Rühl Schulter-Sätze und Masseessen (Reis & Fleisch)",
    description:
      "Rühl-Stil zum Loggen: schwere Schulter-Sätze, Shrugs, Masseessen aus Reis und Fleisch — deutsches IFBB-Muster, kalorienmäßig an dich anpassen.",
    keywords: [
      "Markus Rühl Schultertraining Sätze loggen",
      "Rühl Masseernährung Reis Fleisch",
      "deutscher IFBB Schultertag",
      "schwere Grundübungen Trainingslog",
      "Trapez Shrugs Satzzahlen",
    ],
    h1: "Markus Rühl: Schulter-Sätze und Masseessen aus Reis und Fleisch",
    dietHeading: "Rühl-Masseessen: Fleisch, Reis, Hafer, Shakes — Protein zuerst",
    trainingHeading: "Schwerer Schultertag und Grundübungen zum Eintragen",
    adaptHeading: "So loggst du Rühl-Schwere ohne 6.000 kcal",
    adapt:
      "Grundübungen schwer, Isolationen danach. Schultertag nicht als Finisher. Kalorien aus deinem Gewicht, nicht aus seinem Off-Season-Topf. Sätze und Last ins Logbuch — nicht das Ego.",
    iconAlt:
      "Illustriertes Icon von Markus Rühl für Schultertraining und Masseernährung",
    relatedPostIds: [
      "progressive-overload-explained",
      "best-high-protein-foods-muscle-growth",
      "creatine-benefits-and-side-effects",
    ],
    faqs: [
      {
        question: "Wie trainierte Markus Rühl die Schultern?",
        answer:
          "Schweres Drücken, viele Seitheben-Sätze, Shrugs. Im Logbuch: Überkopfdrücken als Hauptlift, Seitheben mit gleicher Übung jede Woche. Pausiere lange an den schweren Sätzen.",
      },
      {
        question: "Was aß Rühl in der Massephase grob?",
        answer:
          "Fleisch, Reis, Hafer, Shakes — Kalorien und Protein zuerst. 5.000+ kcal sind Profimaß. Du brauchst einen eigenen Zielwert, dann dieselbe Lebensmittel-Liste in kleineren Portionen.",
      },
      {
        question: "Kann ich Rühl-Volumen mit einem 3-Tage-Plan kombinieren?",
        answer:
          "Ja: schwere Grundübungen an 3 Tagen, ein extra Schulter-Finisher wenn die Gelenke still sind. Nicht 5 harte Bro-Tage plus Job.",
      },
    ],
    summary:
      "Darmstadt. IFBB Pro, bekannt für enorme Schultern und Trapez. Schweres Eisen, klare Massekost.",
    icon: "/images/athletes/markus-ruehl.jpg",
    diet: {
      intro:
        "Masse heißt: Fleisch, Reis, Hafer, Shakes. Keine Spielerei — Kalorien und Protein zuerst.",
      calories: "ca. 5.000–6.000+ kcal in der Masse",
      protein: "250–350 g",
      carbs: "500–800 g",
      fats: "80–120 g",
      meals: [
        {
          name: "Mahlzeit 1",
          items: "Haferflocken, Eier, Shake",
        },
        {
          name: "Mahlzeit 2",
          items: "Hähnchen oder Rind, Reis",
        },
        {
          name: "Mahlzeit 3",
          items: "Hackfleisch, Reis oder Nudeln",
        },
        {
          name: "Mahlzeit 4",
          items: "Pute, Kartoffel, Gemüse",
        },
        {
          name: "Mahlzeit 5",
          items: "Fisch oder Steak, Reis",
        },
        {
          name: "Mahlzeit 6",
          items: "Quark oder Casein, Nüsse",
        },
      ],
      notes:
        "Wettkampf: weniger Fett und Abendkohlenhydrate. Off-Season: extra Reis, nicht extra Chaos.",
    },
    training: {
      intro:
        "Grundübungen schwer, Isolation danach. Weniger Show, mehr Last. 4–5 harte Tage.",
      split: "Bro-Split · 4–5 Tage",
      days: [
        {
          name: "Tag 1 — Brust / Trizeps",
          exercises: [
            { name: "Bankdrücken", work: "4 × 6–10" },
            { name: "Schrägbank", work: "4 × 8–12" },
            { name: "Dips", work: "3 × 8–12" },
            { name: "Trizepsdrücken", work: "3 × 10–12" },
          ],
        },
        {
          name: "Tag 2 — Rücken / Bizeps",
          exercises: [
            { name: "Kreuzheben oder Rudern", work: "4 × 6–10" },
            { name: "Klimmzüge / Lat", work: "4 × 8–12" },
            { name: "Rudern", work: "3 × 8–12" },
            { name: "Curls", work: "3 × 8–12" },
          ],
        },
        {
          name: "Tag 3 — Beine",
          exercises: [
            { name: "Kniebeuge", work: "5 × 6–12" },
            { name: "Beinpresse", work: "4 × 10–15" },
            { name: "Beinbeuger", work: "4 × 10–12" },
            { name: "Waden", work: "4 × 10–15" },
          ],
        },
        {
          name: "Tag 4 — Schulter",
          exercises: [
            { name: "Schulterdrücken", work: "4 × 6–10" },
            { name: "Seitheben", work: "5 × 10–15" },
            { name: "Face Pull / Reverse Fly", work: "3 × 12–15" },
            { name: "Shrugs", work: "4 × 8–12" },
          ],
        },
      ],
      notes:
        "Schwere Sätze, lange Pausen an den Grundübungen. Schultertag ist bei Rühl kein Nebentag.",
    },
    cta: {
      text: "Eigenen Plan in Armstrong bauen →",
      link: "Gym-Planer öffnen",
    },
    disclaimer:
      "Vereinfachte Zusammenfassung aus öffentlich bekannten Interviews. Kein offizieller Plan, keine medizinische Beratung.",
  },
  {
    slug: "dennis-wolf",
    name: "Dennis Wolf",
    country: "DE",
    lang: "de",
    honorific: "IFBB Pro · Olympia Top 4",
    seoTitle: "Dennis Wolf Olympia-Prep Mahlzeiten und Schulter-Bein-Log",
    description:
      "Wolf-Prep auf Deutsch: Hähnchen-Reis-Mahlzeiten, Schulter- und Quad-Betonung, 5-Tage-Split zum Eintragen — keine 1:1-Olympia-Kopie.",
    keywords: [
      "Dennis Wolf Olympia Prep Mahlzeiten",
      "Wolf Schulter Quad Split loggen",
      "deutscher Olympia Bodybuilder Ernährung",
      "saubere Profi-Kost Hähnchen Reis",
      "X-Frame Training Sätze",
    ],
    h1: "Dennis Wolf: Olympia-Prep-Mahlzeiten und Schulter-Bein-Split",
    dietHeading: "Wolf-Prep-Essen: Hähnchen, Reis, Protein immer, Carbs ums Training",
    trainingHeading: "5-Tage-Split mit Extra-Schulter und Beinen zum Loggen",
    adaptHeading: "So trackst du Wolf-Form ohne Profi-Prep",
    adapt:
      "Form vor Last. Schulterheben und Kniebeuge jede Woche notieren. Carbs an Trainingstagen, nicht am rest day. Protein bleibt hoch, wenn die Kalorien fallen.",
    iconAlt:
      "Illustriertes Icon von Dennis Wolf für Olympia-Prep-Mahlzeiten und Split",
    relatedPostIds: [
      "bodybuilding-meal-plan-macros-guide",
      "how-much-protein-per-day",
      "how-to-track-gym-workouts-effectively",
    ],
    faqs: [
      {
        question: "Wie sah Dennis Wolfs Wettkampfessen grob aus?",
        answer:
          "Saubere Profi-Kost: Eiklar, Hähnchen, Reis, Gemüse, Shake. Fette und späte Kohlenhydrate in der Prep zuerst runter. Protein bleibt. Deine kcal setzt du selbst.",
      },
      {
        question: "Warum Schulter und Beine extra bei Wolf?",
        answer:
          "X-Frame: breite Schulter, enge Taille, volle Quads. Log Seitheben-Volumen und Kniebeuge getrennt, statt nur Bank und Lat.",
      },
      {
        question: "Wie viele Tage trainierte Wolf typisch?",
        answer:
          "Fünf Bro-Tage, oft ein fünfter für Schwachstellen. Für Berufstätige: vier Tage, dieselben Hauptlifts, Rest ehrlich leer lassen.",
      },
    ],
    summary:
      "Geboren in Tokmak, Karriere in Deutschland. Olympia-Top-4, bekannt für X-Frame, Schulter und Quads.",
    icon: "/images/athletes/dennis-wolf.jpg",
    diet: {
      intro:
        "Saubere Profi-Kost: Hähnchen, Reis, Gemüse, Shakes. Kohlenhydrate ums Training, Protein immer.",
      calories: "ca. 4.000–5.000 kcal Off-Season · weniger in der Prep",
      protein: "220–280 g",
      carbs: "350–550 g",
      fats: "50–80 g",
      meals: [
        {
          name: "Mahlzeit 1",
          items: "Eiklar, Hafer, Beeren",
        },
        {
          name: "Mahlzeit 2",
          items: "Hähnchen, Reis, Gemüse",
        },
        {
          name: "Pre-Workout",
          items: "Pute, Reis oder Cream of Rice",
        },
        {
          name: "Post-Workout",
          items: "Whey, Banane oder Reis",
        },
        {
          name: "Mahlzeit 5",
          items: "Fisch oder Rind, Kartoffel, Salat",
        },
        {
          name: "Mahlzeit 6",
          items: "Quark oder Casein",
        },
      ],
      notes:
        "Prep: Fette und späte Kohlenhydrate zuerst runter. Protein bleibt hoch.",
    },
    training: {
      intro:
        "Klassischer Profi-Split. Form vor Ego. Schulter und Beine bekommen extra Liebe.",
      split: "Bro-Split · 5 Tage",
      days: [
        {
          name: "Tag 1 — Brust",
          exercises: [
            { name: "Schrägbank", work: "4 × 8–12" },
            { name: "Flachbank", work: "4 × 8–12" },
            { name: "Fliegende", work: "3 × 10–15" },
            { name: "Dips", work: "3 × 10" },
          ],
        },
        {
          name: "Tag 2 — Rücken",
          exercises: [
            { name: "Klimmzüge / Lat", work: "4 × 8–12" },
            { name: "Rudern", work: "4 × 8–12" },
            { name: "Kreuzheben leicht", work: "3 × 6–10" },
            { name: "Face Pull", work: "3 × 12–15" },
          ],
        },
        {
          name: "Tag 3 — Beine",
          exercises: [
            { name: "Kniebeuge", work: "4 × 8–12" },
            { name: "Beinpresse", work: "4 × 10–15" },
            { name: "Beinstrecker", work: "3 × 12–15" },
            { name: "Beinbeuger", work: "3 × 10–12" },
          ],
        },
        {
          name: "Tag 4 — Schulter / Arme",
          exercises: [
            { name: "Schulterdrücken", work: "4 × 8–12" },
            { name: "Seitheben", work: "5 × 12–15" },
            { name: "Curls", work: "3 × 10–12" },
            { name: "Trizepsdrücken", work: "3 × 10–12" },
          ],
        },
      ],
      notes:
        "Fünfter Tag oft Schwachstelle (Arme oder hintere Schulter). Pausen lang genug für schwere Sätze.",
    },
    cta: {
      text: "Eigenen Plan in Armstrong bauen →",
      link: "Gym-Planer öffnen",
    },
    disclaimer:
      "Vereinfachte Zusammenfassung aus öffentlich bekannten Interviews. Kein offizieller Plan, keine medizinische Beratung.",
  },
  {
    slug: "guenter-schlierkamp",
    name: "Günter Schlierkamp",
    country: "DE",
    lang: "de",
    honorific: "Arnold Classic 2002",
    seoTitle: "Günter Schlierkamp Arnold Classic 2002 — Masse-Log (kurz)",
    description:
      "Gentle Giant zum Nachlesen: Arnold-Classic-Sieger 2002, große Kalorien, Beinsätze und Masseessen — Volumen ans eigene Logbuch anpassen.",
    keywords: [
      "Günter Schlierkamp Arnold Classic 2002 Ernährung",
      "Gentle Giant Beintraining Sätze",
      "deutscher Masseaufbau Mahlzeitenliste",
      "großer Bodybuilder Kalorien loggen",
      "Schlierkamp Split nachmachen",
    ],
    h1: "Günter Schlierkamp: Arnold Classic 2002 Masseessen und Bein-Log",
    dietHeading: "Masseessen für große Hebel — feste Mahlzeiten, nicht Chaos",
    trainingHeading: "Beine und Grundübungen im Gentle-Giant-Muster loggen",
    adaptHeading: "So skalierst du Schlierkamp-Volumen auf normale Stunden",
    adapt:
      "Große Hebel, kontrollierte Wiederholungen. Kniebeuge und Rudern zählen. Extra Reis nur wenn das Gewicht und der Schlaf mitziehen. 3–4 harte Tage schlagen 5 müde.",
    iconAlt:
      "Illustriertes Icon von Günter Schlierkamp für Arnold-Classic-Masseplan",
    relatedPostIds: [
      "three-day-gym-workout-busy-professionals",
      "progressive-overload-explained",
      "best-high-protein-foods-muscle-growth",
    ],
    faqs: [
      {
        question: "Was gewann Günter Schlierkamp 2002?",
        answer:
          "Die Arnold Classic. Der Plan hier ist kein Wettkampfprotokoll, sondern das deutsche Masse-Muster: viele feste Mahlzeiten, schwere Beine, volle Range.",
      },
      {
        question: "Brauche ich 6.000 kcal weil Schlierkamp groß war?",
        answer:
          "Nein. Große Athleten brauchen mehr Reis — du brauchst deine Erhaltungsmenge plus einen kleinen Überschuss. Log Körpergewicht 2× pro Woche, nicht seinen Teller.",
      },
      {
        question: "Wie viele Beinsätze sind sinnvoll?",
        answer:
          "Vier Kniebeuge-Sätze plus Beinpresse oder Ausfallschritte reicht den meisten. Er hatte Profi-Recovery. Steigere Last, nicht Übungssalat.",
      },
    ],
    summary:
      "Olfen, Deutschland. Arnold Classic Sieger 2002. Sehr groß, freundliche Bühne, klassisches deutsches Masse-Training.",
    icon: "/images/athletes/guenter-schlierkamp.jpg",
    diet: {
      intro:
        "Viel essen, um 130+ kg Bühne zu füllen. Protein und Kohlenhydrate in festen Mahlzeiten.",
      calories: "ca. 5.000–6.500 kcal Off-Season",
      protein: "250–320 g",
      carbs: "500–800 g",
      fats: "70–110 g",
      meals: [
        {
          name: "Mahlzeit 1",
          items: "Eier, Hafer, Obst",
        },
        {
          name: "Mahlzeit 2",
          items: "Hähnchen, Reis",
        },
        {
          name: "Mahlzeit 3",
          items: "Rind, Kartoffel oder Reis",
        },
        {
          name: "Mahlzeit 4",
          items: "Pute, Nudeln oder Reis, Gemüse",
        },
        {
          name: "Mahlzeit 5",
          items: "Fisch, Kartoffel, Salat",
        },
        {
          name: "Mahlzeit 6",
          items: "Quark, Nüsse",
        },
      ],
      notes:
        "Prep: Portionen kleiner, gleiche Struktur. Große Athleten brauchen mehr Reis — nicht mehr Chaos.",
    },
    training: {
      intro:
        "Volumen, volle Range, Grundübungen. Größe kommt von Kniebeuge, Bank, Rudern — nicht nur Isolation.",
      split: "Bro-Split · 5 Tage",
      days: [
        {
          name: "Tag 1 — Brust / Trizeps",
          exercises: [
            { name: "Bankdrücken", work: "4 × 8–12" },
            { name: "Schrägbank", work: "4 × 8–12" },
            { name: "Fliegende", work: "3 × 10–12" },
            { name: "Trizepsdrücken", work: "3 × 10–12" },
          ],
        },
        {
          name: "Tag 2 — Rücken / Bizeps",
          exercises: [
            { name: "Klimmzüge / Lat", work: "4 × 8–12" },
            { name: "Rudern", work: "4 × 8–12" },
            { name: "Kreuzheben", work: "3 × 6–10" },
            { name: "Curls", work: "3 × 10–12" },
          ],
        },
        {
          name: "Tag 3 — Beine",
          exercises: [
            { name: "Kniebeuge", work: "5 × 8–12" },
            { name: "Beinpresse", work: "4 × 10–15" },
            { name: "Ausfallschritte", work: "3 × 10" },
            { name: "Beinbeuger", work: "3 × 10–12" },
          ],
        },
        {
          name: "Tag 4 — Schulter",
          exercises: [
            { name: "Schulterdrücken", work: "4 × 8–12" },
            { name: "Seitheben", work: "4 × 12–15" },
            { name: "Reverse Fly", work: "3 × 12–15" },
            { name: "Shrugs", work: "3 × 10–12" },
          ],
        },
      ],
      notes:
        "Fünfter Tag Arme oder Schwachstelle. Große Hebel — kontrollierte Wiederholungen statt Maximalsinglest.",
    },
    cta: {
      text: "Eigenen Plan in Armstrong bauen →",
      link: "Gym-Planer öffnen",
    },
    disclaimer:
      "Vereinfachte Zusammenfassung aus öffentlich bekannten Quellen. Kein offizieller Plan, keine medizinische Beratung.",
  },
  {
    slug: "patrick-tuor",
    name: "Patrick Tuor",
    country: "CH",
    lang: "de",
    honorific: "IFBB Pro · Schweiz",
    seoTitle: "Patrick Tuor IFBB Schweiz — 4-Tage-Split und Mahlzeitenlog",
    description:
      "Schweizer IFBB Pro Patrick Tuor: europäische Mahlzeiten (Fleisch, Reis, Quark) und 4-Tage-Split zum Eintragen — seltenes CH-Thema, konkret gehalten.",
    keywords: [
      "Patrick Tuor IFBB Schweiz Ernährungsplan",
      "Schweizer Bodybuilder 4 Tage Split",
      "IFBB Pro Schweiz Mahlzeitenlog",
      "europäische Bodybuilding Kost Reis Fleisch",
      "Bodybuilding Schweiz Trainingslog",
    ],
    h1: "Patrick Tuor: Schweizer IFBB-Mahlzeiten und 4-Tage-Split",
    dietHeading: "CH-Profi-Kost: Fleisch, Reis, Eier, Quark — feste Zeiten",
    trainingHeading: "4-Tage-Bro-Split zum Loggen (Bank, Kniebeuge, Rudern)",
    adaptHeading: "So nutzt du Tuor als Schweizer Trainingslog",
    adapt:
      "Vier Tage, Grundübungen, Isolationen danach. Kalorien lokal anpassen. Weniger Showpläne als bei Olympia-Stars — deshalb Sätze ehrlich zählen, nicht kopieren was fehlt.",
    iconAlt:
      "Illustriertes Icon von Patrick Tuor für den Schweizer IFBB-Plan",
    relatedPostIds: [
      "how-to-track-gym-workouts-effectively",
      "bodybuilding-meal-plan-macros-guide",
      "creatine-benefits-and-side-effects",
    ],
    faqs: [
      {
        question: "Gibt es einen offiziellen Patrick-Tuor-Diätplan?",
        answer:
          "Kein verlässliches öffentliches Wettkampfblatt. Diese Seite ist ein kurzes IFBB-Europa-Template: feste Mahlzeiten, Reis und Fleisch, 4 Trainingstage. Kalorien selbst setzen.",
      },
      {
        question: "Wie viele Tage trainieren Schweizer IFBB-Profis typisch?",
        answer:
          "Oft 4–5. Hier 4 klare Bro-Tage, damit Beruf und Halle zusammenpassen. Log Bank, Kniebeuge, Klimmzüge/Rudern als Nordsterne.",
      },
      {
        question: "Welche Lebensmittel passen zu einem CH-Profi-Muster?",
        answer:
          "Eier, Hähnchen, Rind, Reis, Kartoffel, Quark. Kein Fast-Food-Bulk. Protein zuerst, dann Kohlenhydrate ums Training — wie in den Makro-Guides, nur mit lokaler Kost.",
      },
    ],
    summary:
      "Schweiz. IFBB Pro — einer der bekanntesten Schweizer Bodybuilder. Klassischer europäischer Profi-Stil.",
    icon: "/images/athletes/patrick-tuor.jpg",
    diet: {
      intro:
        "Europäische 90er-Kost: Fleisch, Reis, Eier, Milchprodukte. Feste Mahlzeiten, kein Fast-Food-Bulk.",
      calories: "ca. 3.500–4.500 kcal",
      protein: "200–260 g",
      carbs: "300–450 g",
      fats: "50–80 g",
      meals: [
        {
          name: "Mahlzeit 1",
          items: "Eier, Hafer oder Brot",
        },
        {
          name: "Mahlzeit 2",
          items: "Hähnchen, Reis, Gemüse",
        },
        {
          name: "Mahlzeit 3",
          items: "Rind oder Pute, Kartoffel",
        },
        {
          name: "Mahlzeit 4",
          items: "Fisch, Reis, Salat",
        },
        {
          name: "Mahlzeit 5",
          items: "Quark oder Shake, etwas Obst",
        },
      ],
      notes:
        "Weniger öffentlich dokumentiert als Olympia-Stars. Das ist ein kurzes IFBB-Europa-Template, kein geleakter Wettkampfplan.",
    },
    training: {
      intro:
        "Grundübungen, 4–5 Tage, Isolationen danach. Alte Schule: Bank, Kniebeuge, Rudern, Drücken.",
      split: "Bro-Split · 4 Tage",
      days: [
        {
          name: "Tag 1 — Brust / Trizeps",
          exercises: [
            { name: "Bankdrücken", work: "4 × 8–12" },
            { name: "Schrägbank", work: "3 × 8–12" },
            { name: "Dips", work: "3 × 8–12" },
            { name: "Trizepsdrücken", work: "3 × 10–12" },
          ],
        },
        {
          name: "Tag 2 — Rücken / Bizeps",
          exercises: [
            { name: "Klimmzüge / Lat", work: "4 × 8–12" },
            { name: "Rudern", work: "4 × 8–12" },
            { name: "Kreuzheben", work: "3 × 6–10" },
            { name: "Curls", work: "3 × 8–12" },
          ],
        },
        {
          name: "Tag 3 — Beine",
          exercises: [
            { name: "Kniebeuge", work: "4 × 8–12" },
            { name: "Beinpresse", work: "3 × 10–15" },
            { name: "Beinbeuger", work: "3 × 10–12" },
            { name: "Waden", work: "4 × 10–15" },
          ],
        },
        {
          name: "Tag 4 — Schulter",
          exercises: [
            { name: "Schulterdrücken", work: "4 × 8–12" },
            { name: "Seitheben", work: "4 × 10–15" },
            { name: "Reverse Fly", work: "3 × 12–15" },
            { name: "Shrugs", work: "3 × 8–12" },
          ],
        },
      ],
      notes:
        "Pausen zwischen den Einheiten. Wer den Profi-Look will, trackt Sätze — kopiert nicht blind Profi-Last.",
    },
    cta: {
      text: "Eigenen Plan in Armstrong bauen →",
      link: "Gym-Planer öffnen",
    },
    disclaimer:
      "Vereinfachtes IFBB-Europa-Template. Kein offizieller Plan, keine medizinische Beratung.",
  },
];

export function getAthlete(slug: string): Athlete | undefined {
  return athletes.find((athlete) => athlete.slug === slug);
}

export function athleteBannerPath(athlete: Pick<Athlete, "icon">): string {
  return athlete.icon.replace(/\.jpg$/i, "-banner.jpg");
}

export function getAthleteSlugs(): string[] {
  return athletes.map((athlete) => athlete.slug);
}

export function getAthletesByCountry(): {
  country: AthleteCountryMeta;
  athletes: Athlete[];
}[] {
  return ATHLETE_COUNTRY_CODES.flatMap((code) => {
    const group = athletes.filter((athlete) => athlete.country === code);
    if (group.length === 0) {
      return [];
    }
    return [{ country: ATHLETE_COUNTRIES[code], athletes: group }];
  });
}

export type AthletePromoSlot = "diet" | "training";

export interface AthletePromoPicks {
  diet: Athlete;
  training: Athlete;
}

function shuffleAthletes(
  list: Athlete[],
  random: () => number,
): Athlete[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const current = copy[i];
    const swap = copy[j];
    if (current === undefined || swap === undefined) {
      continue;
    }
    copy[i] = swap;
    copy[j] = current;
  }
  return copy;
}

/** Two other athletes for in-page ad banners. Diet and training slots stay distinct. */
export function pickPromoAthletes(
  currentSlug: string,
  random: () => number = Math.random,
): AthletePromoPicks | null {
  const others = athletes.filter((athlete) => athlete.slug !== currentSlug);
  if (others.length < 2) {
    return null;
  }

  const [diet, training] = shuffleAthletes(others, random);
  if (!diet || !training) {
    return null;
  }

  return { diet, training };
}

export function getRelatedAthletes(slug: string, limit = 3): Athlete[] {
  const current = getAthlete(slug);
  if (!current) {
    return [];
  }

  const scored = athletes
    .filter((athlete) => athlete.slug !== slug)
    .map((athlete) => {
      let score = 0;
      if (athlete.country === current.country) score += 3;
      if (athlete.lang === current.lang) score += 1;
      return { athlete, score };
    })
    .sort((a, b) => b.score - a.score || a.athlete.name.localeCompare(b.athlete.name));

  return scored.slice(0, limit).map((entry) => entry.athlete);
}

export const athleteIndexSeo = {
  title: "Short Bodybuilder Meal Logs by Country (USA, UK, Ireland, DACH)",
  description:
    "Country-by-country gym logs: Coleman 6-meal day, Yates HIT, Irish IFBB contest eating. German block: Arnold Doppel-Split, Rühl shoulders, Wolf prep. English + Deutsch on one URL.",
  keywords: [
    "Irish IFBB pro contest diet",
    "Blood and Guts 4 day log",
    "Ronnie Coleman 6 meal day",
    "Dublin bodybuilding split",
    "Arnold Doppel-Split Logbuch",
    "Markus Rühl Schulter Sätze",
    "Schweizer IFBB Mahlzeitenlog",
    "how to log bodybuilder split",
  ],
} as const;

export const athleteIndexFaq = [
  {
    lang: "en" as const,
    question: "Where can I log a Dorian Yates Blood & Guts week?",
    answer:
      "Open the Yates page: four days, one working set to failure, written as a tracker log. Rest days stay empty. It is not six-day PPL.",
  },
  {
    lang: "en" as const,
    question: "Is there a short Irish IFBB contest diet?",
    answer:
      "Yes — John Quinn’s Dublin page is a high-protein contest template plus a 5-day split you can run around Irish gym hours. Calories still come from your stats.",
  },
  {
    lang: "en" as const,
    question: "Are these official Olympia meal sheets?",
    answer:
      "No. Each page is a short original log: meals, split, and how to track it. Not medical advice. Pair with the diet planner and gym planner so the numbers fit you.",
  },
  {
    lang: "de" as const,
    question: "Wo finde ich Arnold als Doppel-Split zum Eintragen?",
    answer:
      "Auf der Arnold-Seite: 6-Tage-Muster, Brust/Rücken am gleichen Tag, Mahlzeitenliste. Eine Einheit loggen, nicht zwei — Sätze halbieren.",
  },
  {
    lang: "de" as const,
    question: "Gibt es deutsche Seiten zu Rühl, Wolf und Schlierkamp?",
    answer:
      "Ja. Schulter-Sätze und Masseessen (Rühl), Olympia-Prep-Mahlzeiten (Wolf), Arnold-Classic-Masse (Schlierkamp), plus Tuor für die Schweiz. Kalorien selbst setzen.",
  },
] as const;
