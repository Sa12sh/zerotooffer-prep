// Complete Basic-to-Advanced English Mastery Curriculum (Level 1 Basics -> Level 5 Fluency & Workplace Pro).
// Every core concept in ENGLISH_MASTERY_CONCEPTS connects automatically with the Short Notes Vault when completed.

export const ENGLISH_LEVELS_ROADMAP = [
  {
    level: "Level 1 • Foundations (A0–A1)",
    focus: "Parts of Speech, Pronoun Cases, A/An/The Articles, In/On/At Prepositions, Do/Does/Did Questions",
    goal: "Eliminate basic structural errors so every sentence you build has clean Subject + Verb + Object grammar.",
    lessonIds: ["en-c1", "en-c2"],
  },
  {
    level: "Level 2 • The 12 Tenses & Verbs (A2–B1)",
    focus: "All 12 Tenses Timeline, Stative Verbs Trap, Past Perfect (earlier of 2 past actions), Irregular V1/V2/V3",
    goal: "Always pick the exact verb tense for past experience, present skills, live tasks, and future goals.",
    lessonIds: ["en-c3", "en-c4"],
  },
  {
    level: "Level 3 • Sentence Mastery (B1–B2)",
    focus: "Modals (can/could/should/must/used to), 4 Conditionals (0/1/2/3), Active/Passive Voice & Indirect Speech",
    goal: "Express hypothetical ideas, polite requests, passive technical reports, and quoted statements effortlessly.",
    lessonIds: ["en-c5", "en-c6"],
  },
  {
    level: "Level 4 • Advanced Grammar & Writing (B2–C1)",
    focus: "Subject-Verb Agreement Traps, Relative Clauses (Who/Whom/Which/That), Parallelism, Modifiers & Punctuation",
    goal: "Score 90%+ in TCS/Capgemini/GATE Verbal error spotting and write clean punctuation-error-free emails/essays.",
    lessonIds: ["en-c7", "en-c8"],
  },
  {
    level: "Level 5 • Fluent Speaking & Real-World Pro (C1)",
    focus: "Top 24 Indianisms Fixed, Workplace Phrasal Verbs, Idioms, Silent Letters, Roleplay Dialogues & PEEL Essays",
    goal: "Speak calmly in HR interviews, GDs, standups, and phone rounds without translation hesitation.",
    lessonIds: ["en-c9", "en-c10"],
  },
];

export const ENGLISH_FOUNDATION_TABLES = {
  partsOfSpeech: [
    { pos: "Noun", job: "Names a person, place, thing, idea, or quality", example: "Riya, Bengaluru, laptop, honesty", tip: "Uncountable nouns (`advice, information, luggage, furniture, feedback`) NEVER take plural `-s` or `a/an`!" },
    { pos: "Pronoun", job: "Replaces a noun to avoid repetition", example: "I, me, he, she, they, who, whom, which, myself", tip: "Say `'It was he and I'` as subjects, `'Give it to him and me'` after prepositions (`between you and me` NEVER `between you and I`!)." },
    { pos: "Verb", job: "Action OR state of being (heart of every sentence)", example: "write, build, seem, own, am, was, have", tip: "Every complete sentence MUST have at least one finite verb showing tense/subject agreement." },
    { pos: "Adjective", job: "Describes a NOUN or PRONOUN (which one, how many, what kind)", example: "clean code, three bugs, reliable API", tip: "Sensory linking verbs (`feel, look, smell, sound, taste, seem`) take ADJECTIVES, NOT adverbs: `'I feel good'` (NOT `'well'` for mood)." },
    { pos: "Adverb", job: "Describes a VERB, ADJECTIVE, or another ADVERB", example: "runs quickly, very fast, almost always", tip: "`Hard` (with effort: `worked hard`) vs `Hardly` (almost zero: `I hardly slept`!)." },
    { pos: "Preposition", job: "Shows relationship of time, place, or direction before a noun", example: "at 5 PM, on Monday, in 2027, between A & B", tip: "`Discuss, emphasize, comprise, inform, order` take NO preposition (`discuss the plan` ❌ `discuss about the plan`)." },
    { pos: "Conjunction", job: "Connects words, phrases, or clauses", example: "and, but, or, although, because, while", tip: "NEVER use BOTH `Although` + `but` (`Although I practiced, YET/I passed` -> pick ONE connector!)." },
    { pos: "Determiners & Articles", job: "Clarify WHICH or HOW MANY (`a, an, the, this, few, much`)", example: "a university, an hour, the Himalayas, little water", tip: "`Few / a few / the few` for COUNTABLE plural nouns; `little / a little / the little` for UNCOUNTABLE nouns." },
  ],
  pronouns: [
    { role: "Subject (Does action)", forms: "I, You, He, She, It, We, They, Who", ex: "She and I solved the bug. / Who wrote this?" },
    { role: "Object (Receives / After Preposition)", forms: "Me, You, Him, Her, It, Us, Them, Whom", ex: "The lead called him and me. / Wait between you and me." },
    { role: "Possessive Adjective (+ Noun)", forms: "My, Your, His, Her, Its, Our, Their, Whose", ex: "Its performance improved. (`it's` = `it is`!)" },
    { role: "Possessive Pronoun (Standalone)", forms: "Mine, Yours, His, Hers, Ours, Theirs", ex: "This notebook is mine, NOT yours. (No apostrophe in `yours/ours/hers`!)" },
    { role: "Reflexive (Same person acts & receives)", forms: "Myself, Yourself, Himself, Herself, Themselves", ex: "I taught myself Python. (NEVER start intro with `'Myself Rahul'` — say `'I am Rahul'`!)" },
  ],
  prepositions: [
    { prep: "AT", rule: "Exact Clock Time • Exact Point / Building Address", examples: "at 9:30 AM, at midnight, at the airport, at the door, at the weekend (UK)" },
    { prep: "ON", rule: "Days • Exact Calendar Dates • Flat Surfaces / Screens", examples: "on Monday, on May 14, on the table, on my phone, on holiday" },
    { prep: "IN", rule: "Months • Years • Seasons • Parts of Day • Enclosed Areas", examples: "in December, in 2027, in the morning, in India, in a folder" },
    { prep: "SINCE vs FOR", rule: "`Since` = Exact Starting Point • `For` = Total Length / Duration", examples: "coding since 2024 (start point) vs coding for 2 years (duration)" },
    { prep: "BY vs UNTIL", rule: "`By` = Latest Deadline • `Until/Till` = Continuous Up To Time", examples: "Submit the form BY Friday (deadline); Wait HERE UNTIL Friday (continuous)" },
    { prep: "BETWEEN vs AMONG", rule: "`Between` = Distinct items (even 3+ named individually) • `Among` = Group", examples: "between Rahul and Priya / split among the team members" },
  ],
};

export const ENGLISH_TWELVE_TENSES = [
  { group: "Present", name: "1. Simple Present", formula: "Subject + V1 / V1(+s/es for he/she/it)", use: "Daily habits, general truths, fixed schedules & stative verbs", ex: "She writes clean code every morning. / Water boils at 100°C.", fix: "❌ 'I am knowing him' -> ✅ 'I know him' (`know/belong/want` never take `-ing`)" },
  { group: "Present", name: "2. Present Continuous", formula: "am / is / are + V-ing", use: "Happening right now at this moment, or temporary project this week", ex: "I am preparing for my Capgemini test right now.", fix: "❌ 'She is working here since 2024' -> ✅ Use Present Perfect Continuous!" },
  { group: "Present", name: "3. Present Perfect", formula: "has / have + V3 (Past Participle)", use: "Finished action with impact NOW / life experience / recent news (`already, yet, just, ever`)", ex: "I have completed three mock exams today.", fix: "❌ 'I have completed it yesterday' -> ✅ Use Simple Past (`I completed it yesterday`)" },
  { group: "Present", name: "4. Present Perfect Continuous", formula: "has / have + been + V-ing", use: "Started in the past AND still continuing right now (`since / for`)", ex: "He has been debugging this API for two hours.", fix: "Do not say 'He is studying since morning' -> always say 'He has been studying since morning'." },
  { group: "Past", name: "5. Simple Past", formula: "Subject + V2 (or `did + not + V1`)", use: "Action completed at a specific finished time (`yesterday, ago, last week, in 2022`)", ex: "They launched the product last year. / Did she call you?", fix: "❌ 'Did you went there?' -> ✅ 'Did you go there?' (`did` already carries past tense!)" },
  { group: "Past", name: "6. Past Continuous", formula: "was / were + V-ing", use: "Ongoing background action in the past, often interrupted by Simple Past", ex: "I was solving an array problem when the power went out.", fix: "Pair longer action (`was + V-ing`) with sudden event (`Simple Past V2`)." },
  { group: "Past", name: "7. Past Perfect", formula: "had + V3", use: "The EARLIER of TWO actions that both happened in the past", ex: "The train had already left before we reached the station.", fix: "Don't use `had + V3` for a single lonely past event without another past reference!" },
  { group: "Past", name: "8. Past Perfect Continuous", formula: "had been + V-ing", use: "Action that had been continuing for some duration BEFORE another past event", ex: "She had been practicing for months before she cleared the 26 LPA drive.", fix: "Includes duration (`for months`) before a past milestone (`cleared`)." },
  { group: "Future", name: "9. Simple Future", formula: "will + V1  |  is/am/are going to + V1", use: "`will` = instant decision, promise, offer; `going to` = already planned/evidence", ex: "I will help you review this right now! / Look at those clouds — it is going to rain.", fix: "Never put `will` inside an `if / when` time clause (`If it will rain` ❌ -> `If it rains` ✅)." },
  { group: "Future", name: "10. Future Continuous", formula: "will be + V-ing", use: "Action that will be in the middle of happening at a specific time tomorrow/later", ex: "Tomorrow at 10 AM, I will be writing my online assessment.", fix: "Great for polite questions: 'Will you be attending the review?'" },
  { group: "Future", name: "11. Future Perfect", formula: "will have + V3", use: "Action that will already be FINISHED BEFORE a future deadline (`by tomorrow, by 2027`)", ex: "By Friday evening, I will have revised all Short Notes.", fix: "Signal cue `By + future time` almost always triggers `will have + V3`!" },
  { group: "Future", name: "12. Future Perfect Continuous", formula: "will have been + V-ing", use: "Continuous duration reached at a specific point in the future", ex: "Next month, I will have been coding daily for an entire year.", fix: "Needs BOTH `By/Next ...` future anchor AND `for <duration>`." },
];

export const ENGLISH_IRREGULAR_VERBS = [
  { v1: "Go", v2: "Went", v3: "Gone", trap: "`Has gone` (still away) vs `Has been` (visited & came back)" },
  { v1: "Do", v2: "Did", v3: "Done", trap: "Question: `Did you DO your homework?` (NEVER `Did you did`)" },
  { v1: "Begin", v2: "Began", v3: "Begun", trap: "Use `began` alone (Simple Past); `has/had begun` with helper" },
  { v1: "Speak", v2: "Spoke", v3: "Spoken", trap: "Passive: `English IS SPOKEN globally` (V3)" },
  { v1: "Write", v2: "Wrote", v3: "Written", trap: "`He wrote clean code` (V2) vs `He has written it` (V3)" },
  { v1: "Choose", v2: "Chose", v3: "Chosen", trap: "Present: `choose` (`/tʃuːz/`) vs Past: `chose` (`/tʃoʊz/`)" },
  { v1: "Take", v2: "Took", v3: "Taken", trap: "`Has taken`, NOT `has took`" },
  { v1: "Know", v2: "Knew", v3: "Known", trap: "No `-s` needed in plural; never `knowed`!" },
  { v1: "Break", v2: "Broke", v3: "Broken", trap: "`The build is broken` (V3 used as adjective)" },
  { v1: "Lie (recline/rest)", v2: "Lay", v3: "Lain", trap: "NO object! `Please lie down`; Yesterday `I lay on the sofa`" },
  { v1: "Lay (place object)", v2: "Laid", v3: "Laid", trap: "NEEDS object! `Lay the book down`; `He laid the keys here`" },
  { v1: "Hang (picture/clothes)", v2: "Hung", v3: "Hung", trap: "`We hung the banner` vs Legal execution: `hanged / hanged`" },
  { v1: "Cost / Put / Cut / Shut", v2: "Cost / Put / Cut / Shut", v3: "Cost / Put / Cut / Shut", trap: "All 3 forms stay IDENTICAL — NEVER `costed` (for price) or `putted`!" },
  { v1: "Rise (go up itself)", v2: "Rose", v3: "Risen", trap: "Intransitive: `Prices rose` vs Transitive `Raise`: `They raised funds`" },
];

export const ENGLISH_TRANSFORMATION_RULES = {
  conditionals: [
    { type: "Zero Conditional (Always True)", formula: "If + Simple Present, Simple Present", example: "If you divide by zero in Python, it raises ZeroDivisionError.", note: "Used for scientific laws, code logic, and universal rules." },
    { type: "1st Conditional (Real Future)", formula: "If + Simple Present, will + V1", example: "If I practice daily, I will crack Round 1.", note: "NEVER write `If I will practice...` — keep `If`-clause in Simple Present!" },
    { type: "2nd Conditional (Unreal / Imaginary Present)", formula: "If + Simple Past (`were`), would + V1", example: "If I were the recruiter, I would hire fast learners.", note: "Always use `If I WERE` (even with `I/he/she`) in formal exams!" },
    { type: "3rd Conditional (Unreal Past Regret)", formula: "If + had + V3, would have + V3", example: "If she had traced the edge case, the test would have passed.", note: "Exams love mixing this up with `'If I would have known...'` ❌ — NEVER put `would have` inside the `If` half!" },
  ],
  voiceTable: [
    { tense: "Simple Present", active: "Developers write tests.", passive: "Tests ARE WRITTEN by developers." },
    { tense: "Simple Past", active: "The team fixed the bug.", passive: "The bug WAS FIXED by the team." },
    { tense: "Present Continuous", active: "Riya is deploying the API.", passive: "The API IS BEING DEPLOYED by Riya." },
    { tense: "Present Perfect", active: "They have cleared the round.", passive: "The round HAS BEEN CLEARED by them." },
    { tense: "Modals (`can/must/will`)", active: "We must validate inputs.", passive: "Inputs MUST BE VALIDATED by us." },
  ],
  punctuation: [
    { mark: "Comma Splice Trap (`,`)", wrong: "I opened the IDE, I fixed the bug.", right: "I opened the IDE, AND I fixed the bug. (Or use `;` or `.`)", rule: "Two independent sentences CANNOT be joined by just a comma alone!" },
    { mark: "Semicolon (`;`)", wrong: "Although it failed; we debugged it.", right: "The API failed; however, we fixed it in 10 minutes.", rule: "Use `;` ONLY to join two complete sentences (often before `however, therefore, moreover`)." },
    { mark: "Apostrophe (`its` vs `it's`)", wrong: "The script lost it's speed.", right: "The script lost ITS speed. (Only write `it's` = `it is` / `it has`!)", rule: "`It's` NEVER shows ownership (`hers, ours, yours, theirs, its` have NO apostrophe!)." },
    { mark: "Colon (`:`)", wrong: "The stack contains: Python and SQL.", right: "Learn three core skills: Python, SQL, and System Design.", rule: "Use a colon ONLY after a complete introductory sentence (never straight after a verb like `is/are/contains`)." },
  ],
  indianisms: [
    { wrong: "Myself Arjun from B.Tech CSE.", right: "I am Arjun, a final-year B.Tech CSE student.", why: "A reflexive pronoun (`myself`) can never stand alone as a sentence subject." },
    { wrong: "Please revert back to me ASAP.", right: "Please reply to me / get back to me as soon as possible.", why: "`Revert` already means return — `back` is redundant AND `revert` literally means go back to an older state." },
    { wrong: "We discussed about the database schema.", right: "We discussed the database schema.", why: "`Discuss`, `emphasize`, `comprise`, `attack`, and `order` take NO `about/on/of` preposition." },
    { wrong: "I am having two years of experience / fever.", right: "I have two years of Python experience.", why: "Ownership/health states use Simple Present `have`, NEVER continuous `am having` (save `having` for food/events: `having lunch`)." },
    { wrong: "Did you went to the placement cell today morning?", right: "Did you go to the placement cell this morning?", why: "Say `this morning/afternoon/evening` (NEVER `today morning`), and `did + V1` (`go`, NOT `went`)." },
    { wrong: "My cousin brother passed out in 2025.", right: "My cousin graduated in 2025.", why: "`Cousin` never needs `brother/sister`; `passed out` means fainted unconscious — use `graduated`!" },
    { wrong: "I am good in English; kindly do the needful.", right: "I am good AT English; please help review this.", why: "We say `good AT` a skill; avoid dated phrases like `do the needful` in modern tech teams." },
    { wrong: "Prepone the interview / Backside of college.", right: "Reschedule the interview earlier / Behind the college.", why: "`Prepone` isn't standard internationally; prefer `move forward / reschedule earlier` and `behind` instead of `backside`." },
  ],
};

export const ENGLISH_SPOKEN_TOOLKIT = {
  dialogues: [
    {
      title: "1. Confident 30-Second Interview Introduction",
      context: "HR / Hiring Manager Round",
      lines: [
        "Interviewer: Tell me about yourself.",
        "You: Good morning! I am [Name], a final-year CSE student passionate about building reliable backend APIs and AI tools.",
        "You: Over the past year, I built two end-to-end projects using Python and SQL, and I enjoy breaking down complex problems into clean, testable steps.",
      ],
    },
    {
      title: "2. Buying Thinking Time Naturally (Without Saying 'Umm')",
      context: "Tough Technical Question / Group Discussion",
      lines: [
        "Say: 'That is a great question — let me organize my thoughts in two parts.'",
        "Say: 'If I understand the question correctly, you are asking whether...'",
        "Say: 'Let me walk you through the intuition first, and then write the steps.'",
      ],
    },
    {
      title: "3. Polite Clarification & Professional Disagreement (GD)",
      context: "Group Discussion / Team Standup",
      lines: [
        "Clarify: 'Could you please repeat the last part? I want to make sure I address your exact point.'",
        "Disagree politely: 'I appreciate your perspective on speed; however, from a data-privacy standpoint, encryption comes first.'",
      ],
    },
    {
      title: "4. Workplace Email Clarity Template",
      context: "Sending Assignment / Following Up With Recruiter",
      lines: [
        "Subject: Application Follow-up — Software Engineer Role ([Your Name])",
        "Body: 'Dear [Name], I hope you are doing well. I completed the technical assessment on [Date] and wanted to thank the team for the opportunity. Please let me know if you need any additional details from my side. Best regards, [Your Name].'",
      ],
    },
  ],
  phrasalVerbs: [
    { pv: "Figure out", meaning: "Understand or solve after thinking", ex: "We figured out why the API returned 403." },
    { pv: "Carry out", meaning: "Execute / perform a task or experiment", ex: "The team carried out load testing before launch." },
    { pv: "Break down", meaning: "Split a big problem into smaller pieces (or machine stops working)", ex: "Break the problem down into input, logic, and edge cases." },
    { pv: "Bring up", meaning: "Mention or raise a topic in discussion", ex: "She brought up an important edge case in the GD." },
    { pv: "Look into", meaning: "Investigate or examine closely", ex: "I will look into the memory leak right away." },
    { pv: "Put off", meaning: "Postpone / delay", ex: "Never put off practicing your basics until exam eve." },
    { pv: "Come across", meaning: "Find or encounter by chance", ex: "I came across a great shortcut for binary trees." },
    { pv: "Turn down", meaning: "Reject or lower volume/offer", ex: "Verify requirements carefully before turning down a feature." },
    { pv: "Wrap up", meaning: "Finish or conclude a meeting/task cleanly", ex: "Let us wrap up our summary with one clear takeaway." },
    { pv: "Point out", meaning: "Highlight / call attention to an error or fact", ex: "Thank you for pointing out that off-by-one bug." },
    { pv: "Keep up with", meaning: "Stay current / match the pace", ex: "Read concise notes daily to keep up with new AI tools." },
    { pv: "Work out", meaning: "Calculate OR succeed cleanly", ex: "Let us work out the time complexity step by step." },
  ],
  silentLettersAndConfusables: [
    { word: "Wednesday / Subtle / Debt / Doubt", note: "Silent `d` in Wednesday (`/ˈwenzdeɪ/`); silent `b` in subtle, debt, doubt!" },
    { word: "Cache / Queue / Tuple / Genre", note: "`Cache` sounds like `cash`; `Queue` sounds like letter `Q`; `Tuple` = `too-pl` or `tuh-pl`." },
    { word: "Affect (Verb) vs Effect (Noun)", note: "Lack of sleep AFFECTS focus (action verb); The EFFECT is low energy (noun result)!" },
    { word: "Advice (Noun - `s` sound) vs Advise (Verb - `z` sound)", note: "She gave me good `advice` (uncountable!); Doctors `advise` daily rest." },
    { word: "Lose (`/luːz/`) vs Loose (`/luːs/`)", note: "`Lose` = fail/misplace (`Don't lose hope`); `Loose` = baggy/not tight (`a loose cable`)." },
    { word: "Complement vs Compliment", note: "ComplEment = complEtes nicely (Frontend complements backend); ComplIment = praise (`Nice job!`)." },
    { word: "Stationary vs Stationery", note: "StationAry = stAys still (parked car); StationEry = pEns, papEr, Envelopes!" },
    { word: "There / Their / They're", note: "`There` = place (`over there`); `Their` = belonging to them (`their laptop`); `They're` = `They are`." },
  ],
};

// 10 Progressive Study Concepts (Connect seamlessly to Study Deck & Auto-Pinned Short Notes Notebook!)
export const ENGLISH_MASTERY_CONCEPTS = [
  {
    id: "en-c1",
    topic: "L1.1 Parts of Speech, Articles (Sound Rule!) & Uncountable Nouns",
    badge: "Level 1 • Absolute Zero",
    detailedConcept: [
      "Every English word plays one of 8 roles: Nouns name things, Pronouns replace nouns (`he, him`), Verbs drive action/state (`build, is`), Adjectives modify nouns (`clean code`), Adverbs modify verbs/adjectives (`runs quickly`), Prepositions show time/place (`on Monday`), Conjunctions link ideas (`because, although`), and Determiners specify scope (`a, an, the`).",
      "The Article rule (`A vs AN`) NEVER depends on the written letter — it depends 100% on the OPENING SPOKEN SOUND! Words starting with consonant vowel-letters like `university` (`yoo-`), `uniform`, or `one-day match` (`wun-`) take **`A`**. Words with silent `H` (`an hour`, `an honest answer`) or vowel-sound acronyms (`an M.Tech degree`, `an SQL query` = `'ess'`) take **`AN`**!",
      "Uncountable nouns represent concepts, fluids, or mass information (`advice, information, luggage, furniture, feedback, news, equipment, progress`). They NEVER take `a/an`, NEVER add `-s`, and ALWAYS take a singular verb (`The news IS encouraging`)."
    ],
    workedExample: "Compare: `'She gave me a useful advice'` ❌ -> `'She gave me a helpful piece of advice'` ✅ (`a university` = `yoo` sound = `A`; `an MBA` = `em` sound = `AN`!).",
    shortNotes: [
      "`A / AN` follows SPOKEN SOUND, not letter (`an honest man`, `a unique idea`, `an SQL developer`)",
      "`THE` highlights specific/unique items (`the sun, the server I restarted`), zero article for general truths (`Music relaxes me`)",
      "Uncountable nouns (`advice, information, luggage, furniture, equipment, news`) -> NO `-s`, singular verb (`is/was`)!",
      "Linking verbs (`feel, look, smell, seem`) take Adjectives (`I feel bad`), NOT Adverbs (`I feel badly`)"
    ],
    trap: "Trap: `'One of my friend live in Delhi'` has TWO errors — ALWAYS write `'One of my FRIEND[S] LIVE[S] in Delhi'` (`of + plural noun`, singular verb!)."
  },
  {
    id: "en-c2",
    topic: "L1.2 Building Clean Sentences, `Do/Does/Did` Questions & `In / On / At`",
    badge: "Level 1 • Basics",
    detailedConcept: [
      "Basic English word order is strictly **Subject + Verb + Object + Place + Time** (`I wrote clean Python code at home yesterday`). Never swap the verb and subject in normal statements.",
      "To form Negatives and Questions: If the sentence already has `am/is/are/was/were/can/will/have(V3)`, simply invert it (`Are you ready?`). If it has NO helper verb (Simple Present / Simple Past action verbs like `go, study, built`), bring in **`Do / Does / Did`** — AND remember the helper steals ALL tense & `-s` endings so the main verb snaps back to clean Base V1!",
      "Master Prepositions cleanly using the Time & Place Pyramid: **`AT`** = exact tiny point (`at 6 PM, at the door`); **`ON`** = medium 1-day/surface (`on Tuesday, on June 5, on screen`); **`IN`** = big container/months/years/cities (`in 2027, in May, in Noida`)."
    ],
    workedExample: "Statement: `'She goes daily'` -> Question: `'DOES she GO daily?'` (NOT `Does she goes?`). Past: `'Did you SUBMIT the code?'` (NOT `Did you submitted?`).",
    shortNotes: [
      "Golden Question Formula: `WH-word + Helper (do/does/did/is/can) + Subject + Base Verb?` (`Why DID he SAY that?`)",
      "`AT` (exact clock/point: `at 5 PM`) -> `ON` (day/date: `on Monday`) -> `IN` (month/year/city: `in 2027`)",
      "`SINCE` (fixed starting timestamp: `since 2023`) vs `FOR` (total length: `for 3 years`)",
      "`Who` asks for Subject (`Who called?`), `Whom` asks for Object (`Whom did you call?`)"
    ],
    trap: "Trap: `'I suggested him to apply'` ❌ -> Verbs like `suggest, explain, propose, say` need `'to'`: `'I explained the bug TO him'` or `'suggested THAT he apply'`!"
  },
  {
    id: "en-c3",
    topic: "L2.1 Mastering Present & Past Tenses (Stative Trap & `had + V3`)",
    badge: "Level 2 • Core Tenses",
    detailedConcept: [
      "Simple Present (`V1 / V1+s`) expresses habits and facts; Present Continuous (`am/is/are + V-ing`) expresses action happening right now. NEVER put **Stative Verbs** of mind, emotion, or possession (`know, understand, believe, prefer, own, belong, contain, seem`) into `-ing` (`I am knowing Python` ❌ -> `I know Python` ✅).",
      "Present Perfect (`has/have + V3`) connects a past event to the PRESENT (`I have built 3 apps`). The instant you attach a FINISHED PAST TIME marker (`yesterday, 2 hours ago, last night, in 2023`), Present Perfect becomes ILLEGAL — switch immediately to **Simple Past (`V2`)**!",
      "Past Perfect (`had + V3`) ONLY exists to show which of **two past actions** happened FIRST (`When I reached the center, the test HAD already STARTED`)."
    ],
    workedExample: "`'She works here since 2024'` ❌ -> Duration up to NOW requires Present Perfect Continuous: `'She HAS BEEN WORKING here since 2024'` ✅!",
    shortNotes: [
      "Finished time word (`yesterday, ago, in 2024`) ALWAYS forces Simple Past (`V2`), NEVER `has/have + V3`!",
      "Ongoing from past until right NOW (`since / for`) requires `has/have been + V-ing` (NOT `is/am/are + V-ing`)",
      "Earlier of two past events = Past Perfect (`had + V3`); later event = Simple Past (`V2`)",
      "Stative verbs (`know, want, own, hate, prefer`) reject `-ing` forms in standard grammar"
    ],
    trap: "Trap: `'It is high time / It is time we start'` ❌ -> In formal exams, `'It is time + subject'` takes Simple Past: `'It is time we STARTED practicing'` ✅!"
  },
  {
    id: "en-c4",
    topic: "L2.2 Future Tenses, `Will vs Going To` & Irregular Verb Traps",
    badge: "Level 2 • Verbs & Future",
    detailedConcept: [
      "Choose Future naturally: **`will + V1`** handles spontaneous decisions made right now (`'Doorbell rang — I will get it'`), promises, or predictions without immediate proof; **`going to + V1`** handles prior plans (`'I am going to take Capgemini next Friday'`) and visual evidence (`'Dark clouds — it is going to rain'`).",
      "**Future Time-Clause Rule:** Even when talking about tomorrow, NEVER put `will` inside clauses beginning with `if, when, before, after, until, as soon as`! Write `'When she ARRIVES, we will start'`, NEVER `'When she will arrive'`.",
      "**Future Perfect (`will have + V3`)** signals completion BEFORE a future deadline (`By 8 PM tomorrow, I will have completed 20 PYQs`). Also memorize troublesome V1/V2/V3 pairs: `lie (recline) -> lay -> lain` vs `lay (put down) -> laid -> laid`."
    ],
    workedExample: "`'Call me as soon as you will reach home'` ❌ -> Remove `will` from the time clause: `'Call me as soon as you REACH home'` ✅!",
    shortNotes: [
      "No `will` after `if, when, until, unless, before, as soon as` (`Wait until I RETURN`, NOT `will return`)",
      "`By + future time` (`By next month`) triggers Future Perfect: `will have + V3`",
      "`Lie down` (`V2=lay, V3=lain`) has NO object; `Lay something down` (`V2=laid, V3=laid`) NEEDS an object",
      "`Cost, put, cut, shut, hurt` stay unchanged across V1 = V2 = V3!"
    ],
    trap: "Trap: `Hanged` (for legal execution) vs `Hung` (for clothes, frames, phones: `I hung up the call` / `hung the poster`)!"
  },
  {
    id: "en-c5",
    topic: "L3.1 Modals (`Can / Could / Used to`) & All 4 Conditionals",
    badge: "Level 3 • Conditionals",
    detailedConcept: [
      "Modals (`can, could, may, might, must, should, will, would`) NEVER take `-s` (`he cans` ❌) and are ALWAYS followed immediately by bare **V1** (`should go`, NEVER `should to go` or `should went`). Watch `used to + V1` (past habit: `'I used to play cricket'`) vs `be used to + V-ing` (accustomed now: `'I am used to waking up early'`).",
      "The 4 Conditionals follow mathematical precision: **Zero** (`If + Present, Present` -> facts), **1st** (`If + Present, will V1` -> real future), **2nd** (`If + Past/were, would V1` -> imaginary present), **3rd** (`If + had V3, would have V3` -> impossible past change).",
      "NEVER place `would` or `would have` inside the **`If`** clause (`'If he would have studied, he would have passed'` ❌ -> `'If he HAD studied, he WOULD HAVE passed'` ✅!)."
    ],
    workedExample: "Unreal Present Wish: `'If I WAS rich, I would travel'` -> In placement/standardized tests ALWAYS write `'If I WERE rich, I would travel'`!",
    shortNotes: [
      "Modal + bare V1 always (`could solve`, `must submit`, NEVER `must to submit`)",
      "`used to + V1` (discontinued past habit) vs `is/am/are used to + NOUN/V-ing` (`I am used to working fast`)",
      "2nd Conditional: `If + Subject + WERE ..., would + V1`; 3rd Conditional: `If + HAD + V3 ..., would have + V3`",
      "`Had I known earlier, I would have applied` = inverted 3rd conditional (drops `If` cleanly!)"
    ],
    trap: "Trap: Saying `'If I would have practiced more...'` — ALWAYS replace `would have` on the `If` side with `had + V3`!"
  },
  {
    id: "en-c6",
    topic: "L3.2 Active ↔ Passive Voice & Direct ↔ Indirect Speech",
    badge: "Level 3 • Transformations",
    detailedConcept: [
      "Active emphasizes WHO did the action (`Developer fixed the bug`); Passive shifts focus onto the RESULT/OBJECT (`The bug was fixed [by the developer]`), which is cleaner in system docs and bug reports. Every Passive verb requires `BE-form + V3`: match the exact tense (`writes -> is written`, `wrote -> was written`, `is writing -> is being written`, `has written -> has been written`).",
      "Direct to Indirect (Reported) Speech takes one step backward in tense whenever the reporting verb is past (`said/told`): Simple Present -> Simple Past; `is/am` -> `was`; Simple Past -> Past Perfect (`had + V3`); `will/can` -> `would/could`; `today/tomorrow` -> `that day / the next day`.",
      "Exception: Scientific laws and universal truths NEVER shift backward (`The mentor said that practice MAKES permanent` stays Simple Present!). And questions reported indirectly lose question word order (`He asked where DID I live` ❌ -> `He asked where I LIVED` ✅!)."
    ],
    workedExample: "Active `'Did Priya deploy the code?'` -> Passive `'WAS the code DEPLOYED by Priya?'` (`Did` Past Simple -> `Was/Were + V3`).",
    shortNotes: [
      "Passive Golden Rule: Keep exact tense + inject `be/is/was/been/being + V3` (NEVER change tense!)",
      "Only TRANSITIVE verbs (taking an object) have Passive voice (`Sleep, go, die, arrive` CANNOT become passive)",
      "`Said to X` -> `Told X` (NEVER `told TO me` ❌); use `asked / inquired` for reported questions (NO `that` before `if/wh-`!)",
      "Reported question flips back to Statement order: `She asked me what my name WAS` (NOT `what WAS my name`)"
    ],
    trap: "Trap: Writing `'He told me THAT where I worked'` — NEVER use `that` directly before a `Wh-` word or `if/whether`!"
  },
  {
    id: "en-c7",
    topic: "L4.1 Advanced Agreement, `Who/Whom`, Clauses & Parallelism",
    badge: "Level 4 • Exam Grammar",
    detailedConcept: [
      "High-frequency Placement Error-Spotting Rules: **`Each / Everyone / Nobody / Either / Neither`** are ALWAYS singular (`Neither of the two APIs WORKS`). **`A number of students`** (= several) takes PLURAL (`are waiting`), whereas **`The number of students`** (= count figure) takes SINGULAR (`is rising`)!",
      "**`Who` vs `Whom`:** Test with `he / him`! If `he` fits (`__ wrote the query? -> HE wrote it`), use **`WHO`**; if `him` fits (`To __ did you send it? -> sent it to HIM`), use **`WHOM`**.",
      "**Parallelism Rule:** Items joined by `and, or, than, both...and, not only...but also` MUST share the exact same grammatical shape (`I enjoy coding, debugging, and learning` ✅ — NEVER `'coding, debugging, and to learn'` ❌)."
    ],
    workedExample: "`'Not only the interns but also the team lead WERE surprised'` ❌ -> Nearest subject `'team lead'` is singular -> `'WAS surprised'` ✅!",
    shortNotes: [
      "`Along with / as well as / together with` -> Verb matches FIRST subject; `Either..or / Neither..nor` -> matches NEAREST subject",
      "`A number of + plural noun` = Plural verb (`are`) | `The number of + plural noun` = Singular verb (`is`)",
      "`Who = he/she` (Subject) vs `Whom = him/her` (Object); `No sooner ... THAN`, `Hardly/Scarcely ... WHEN`",
      "Parallelism: balance `V-ing / V-ing`, `to + V1 / to + V1`, `noun / noun` across comparisons & lists"
    ],
    trap: "Trap: Subjunctive commands (`suggest, recommend, insist, vital THAT...`) use bare V1: `'The lead insisted that the test BE run daily'` (NOT `is/was`!)."
  },
  {
    id: "en-c8",
    topic: "L4.2 Modifiers, Comma Splices & Punctuation Mastery",
    badge: "Level 4 • Clarity & Style",
    detailedConcept: [
      "**Dangling & Misplaced Modifiers:** When a sentence begins with an `-ing` or `-ed` phrase (`'Opening the IDE, the syntax error appeared'`), English forces the noun IMMEDIATELY after the comma to be the doer! Did the syntax error open the IDE? NO! Fix: `'Opening the IDE, I spotted the syntax error'`.",
      "**Comma Splice Rule:** Joining two complete sentences with just a comma (`'My code compiled, all tests passed'`) is an automatic writing deduction. Join two complete thoughts using a period `.`, a semicolon `;`, or a comma + FANBOYS (`and, but, so`).",
      "**Compare `Fewer` vs `Less`, `Its` vs `It's`:** Use **`Fewer`** for countable plural items (`fewer bugs, fewer errors`), **`Less`** for uncountable mass (`less time, less memory`). Never confuse `it's` (`it is`) with possessive `its` (`its output`)."
    ],
    workedExample: "`'Having finished the project, the laptop was shut down'` ❌ -> `'Having finished the project, SHE shut down the laptop'` ✅!",
    shortNotes: [
      "Opening participial phrase (`Walking in...`) -> Person doing the action MUST sit immediately after the comma!",
      "Fix Comma Splice (`Clause1, Clause2`) using `.` or `;` or `, + FANBOYS (for, and, nor, but, or, yet, so)`",
      "`Fewer` = countable (`fewer bugs`) vs `Less` = uncountable (`less latency`, `less water`)",
      "`Between` = exact 2 (or distinct named items); `Among` = 3+ collective group; `Each other` (2) vs `One another` (3+)"
    ],
    trap: "Trap: Putting a colon `:` directly after a verb like `'My hobbies are: coding and reading'` ❌ — write `'My hobbies are coding and reading'` OR `'I have two hobbies: coding and reading'`!"
  },
  {
    id: "en-c9",
    topic: "L5.1 Phrasal Verbs, Connectors & Workplace Idioms",
    badge: "Level 5 • Fluent Vocabulary",
    detailedConcept: [
      "Fluent speakers sound natural not by memorizing 5,000 obscure GRE words, but by mastering **Phrasal Verbs** (Verb + Preposition/Adverb that creates a brand-new meaning: `look into` = investigate, `figure out` = solve, `put off` = delay, `carry out` = execute, `wrap up` = conclude cleanly).",
      "In Reading Comprehension, Essays, and Group Discussions, **Transition Connectors** turn choppy lines into executive English: Contrast (`However, Nevertheless, On the other hand, Despite + Noun`), Cause/Result (`Consequently, Therefore, Because of`), Addition (`Moreover, Furthermore`).",
      "Notice **`Despite` vs `In spite of`**: BOTH take a noun/`V-ing` phrase, and `Despite` NEVER takes `of` (`Despite OF the delay` ❌ -> `Despite the delay` ✅!)."
    ],
    workedExample: "`'Despite of lacking time, we figured out the bug'` ❌ -> `'DESPITE the time crunch, we figured out the root cause and wrapped up the fix'` ✅!",
    shortNotes: [
      "`Look into` (investigate), `Figure out` (solve), `Bring up` (mention), `Put off` (delay), `Wrap up` (finish)",
      "`Despite` = `In spite of` (`Despite + Noun/V-ing`, NEVER write `Despite of`!)",
      "`Because` + Clause (`because it rained`) vs `Because of / Due to` + Noun (`because of the rain`)",
      "Top Idioms: `on the same page` (aligned), `cut corners` (skip quality), `ballpark figure` (rough estimate), `touch base` (brief sync)"
    ],
    trap: "Trap: `'Although it was late, BUT we finished it'` ❌ — NEVER pair `Although` and `But` together; use only one!"
  },
  {
    id: "en-c10",
    topic: "L5.2 Spoken Confidence, Indianisms Fixed & Essay `PEEL` Blueprint",
    badge: "Level 5 • Speaking & Writing Pro",
    detailedConcept: [
      "The fastest way to sound immediately fluent in HR rounds, Capgemini Communication Stage 1, and Client Calls is dropping redundant **Indianisms** (`'Myself Rahul'` -> `'I am Rahul'`, `'Revert back'` -> `'Reply'`, `'Discuss about'` -> `'Discuss'`, `'Today morning'` -> `'This morning'`, `'Pass out'` -> `'Graduate'`).",
      "**Never use filler sounds ('umm, like, basically')**: Pause silently for 1 full second (silence sounds calm and thoughtful!), or bridge cleanly with `'Let me organize that in two points'`.",
      "**Writing High-Scoring Essays (`PEEL` Method — 150–250 words in 15 mins):** Every body paragraph uses **P**oint (clear claim), **E**vidence (real metric or industry trend), **E**xplanation (why it matters), **L**ink (connect back to essay thesis)."
    ],
    workedExample: "Spoken Upgrade: `'Actually basically I passed out in 2026 and I am having strong Python skills'` ❌ -> `'I am a 2026 CSE graduate with hands-on experience building Python APIs'` ✅!",
    shortNotes: [
      "Drop fillers (`umm, actually, basically`); replace with 1-second calm pause + structured phrasing (`First... Second...`)",
      "Kill top 5 traps: `I am [Name]` (not `Myself`), `Reply` (not `Revert back`), `Discuss X` (not `about X`), `This morning`, `Graduated`",
      "Read-Aloud Tips: Stress keywords slightly, pause briefly at commas & periods, don't race syllables!",
      "Essay `PEEL` Structure: Intro (Hook + Thesis) -> 2× PEEL Body Paragraphs -> Balanced Conclusion"
    ],
    trap: "Trap in spoken rounds: Speaking ultra-fast when nervous makes clarity drop — slowing down by 15% makes pronunciation sound confident & polished!"
  }
];

export const ENGLISH_MASTERY_QUIZ = [
  // Level 1: Foundations
  { id: "eq-1", level: "Level 1: Basics", topic: "Articles Sound Rule", question: "She completed ______ M.Tech degree from ______ university in Bengaluru.", options: ["a, an", "an, a", "an, an", "a, a"], answerIndex: 1, explanation: "`M` begins with vowel sound `/em/` -> `an M.Tech`; `university` begins with consonant sound `/yoo/` -> `a university`." },
  { id: "eq-2", level: "Level 1: Basics", topic: "Uncountable Nouns", question: "Choose the grammatically CORRECT sentence:", options: ["The mentor gave me many useful advices.", "The mentor gave me a useful advice.", "The mentor gave me useful pieces of advice.", "The mentor gave me some good advices."], answerIndex: 2, explanation: "`Advice` is uncountable — never add `-s` or `a/an`. Use `some advice` or `pieces of advice`." },
  { id: "eq-3", level: "Level 1: Basics", topic: "Do/Does/Did Questions", question: "Did everyone in the lab ______ the latest patch yesterday?", options: ["installed", "installs", "install", "installing"], answerIndex: 2, explanation: "`Did` already carries past tense, so the main verb MUST be base V1 (`install`)." },
  { id: "eq-4", level: "Level 1: Basics", topic: "Prepositions (In/On/At)", question: "The interview starts sharply ______ 9:30 AM ______ Monday ______ November.", options: ["at, on, in", "on, at, in", "in, on, at", "at, in, on"], answerIndex: 0, explanation: "Exact clock -> `at 9:30 AM`; Day -> `on Monday`; Month -> `in November`." },
  { id: "eq-5", level: "Level 1: Basics", topic: "Pronoun Case", question: "Please keep this architecture secret strictly between you and ______.", options: ["I", "me", "myself", "we"], answerIndex: 1, explanation: "After a preposition (`between`), ALWAYS use objective case (`me`, NOT `I` or `myself`)." },
  { id: "eq-6", level: "Level 1: Basics", topic: "Since vs For", question: "Our backend service has been running smoothly ______ the last six hours.", options: ["since", "for", "from", "by"], answerIndex: 1, explanation: "`Six hours` is a total duration -> `for`; starting points (`since 9 AM`) take `since`." },

  // Level 2: 12 Tenses & Verbs
  { id: "eq-7", level: "Level 2: Tenses", topic: "Present Continuous vs Stative", question: "Select the accurate sentence:", options: ["I am knowing all SQL joins now.", "I know all SQL joins now.", "I am having two laptops currently.", "This array is containing integers."], answerIndex: 1, explanation: "Stative verbs (`know, own, belong, contain`) describe states, not progressive actions — use Simple Present `know`." },
  { id: "eq-8", level: "Level 2: Tenses", topic: "Present Perfect vs Simple Past", question: "Rohan ______ his internship certificate two weeks ago.", options: ["has received", "had received", "received", "receives"], answerIndex: 2, explanation: "Finished past time marker (`two weeks ago`) ALWAYS requires Simple Past (`received`), never Present Perfect." },
  { id: "eq-9", level: "Level 2: Tenses", topic: "Past Perfect", question: "By the time we logged into the portal, the assessment window ______.", options: ["already closed", "had already closed", "has already closed", "closes"], answerIndex: 1, explanation: "The assessment closed BEFORE our login (earlier of two past events) -> Past Perfect `had already closed`." },
  { id: "eq-10", level: "Level 2: Tenses", topic: "Future Time Clause", question: "We will celebrate as soon as the final offer letter ______.", options: ["will arrive", "arrives", "arrived", "is going to arrive"], answerIndex: 1, explanation: "After time conjunctions (`as soon as, when, until, if`), use Simple Present (`arrives`) to express future." },
  { id: "eq-11", level: "Level 2: Tenses", topic: "Future Perfect", question: "By next Friday at 5 PM, the team ______ all integration tests.", options: ["will have completed", "completed", "will be complete", "has completed"], answerIndex: 0, explanation: "`By + future time` signals completion ahead of a future deadline -> Future Perfect `will have + V3`." },
  { id: "eq-12", level: "Level 2: Tenses", topic: "Irregular Verbs (Lie vs Lay)", question: "When you finish writing, please ______ the marker gently on the desk.", options: ["lie", "laid", "lay", "lain"], answerIndex: 2, explanation: "`Lay` (`place an object`) takes direct object `the marker`; `lie` means recline without an object." },

  // Level 3: Voice, Speech, Conditionals & Modals
  { id: "eq-13", level: "Level 3: Voice & Conditionals", topic: "2nd Conditional", question: "If I ______ in your place today, I would start with the basics first.", options: ["was", "am", "were", "would be"], answerIndex: 2, explanation: "2nd Conditional (unreal present wish) uses subjunctive `were` across all subjects (`If I were...`)." },
  { id: "eq-14", level: "Level 3: Voice & Conditionals", topic: "3rd Conditional", question: "If Priya ______ the prompt constraints carefully, her test suite would have passed.", options: ["would specify", "would have specified", "had specified", "specifies"], answerIndex: 2, explanation: "3rd Conditional requires `had + V3` inside the `If` clause (`never would have` inside `If`)." },
  { id: "eq-15", level: "Level 3: Voice & Conditionals", topic: "Modals (`Used to`)", question: "After three weeks of daily sprints, he is now completely used to ______ under a timer.", options: ["solve", "solved", "solving", "solves"], answerIndex: 2, explanation: "`be/get used to` means accustomed to something, where `to` is a preposition -> ALWAYS takes `V-ing` (`solving`)." },
  { id: "eq-16", level: "Level 3: Voice & Conditionals", topic: "Active to Passive Voice", question: "Choose the correct Passive form of: `'Who wrote this algorithm?'`", options: ["By whom this algorithm was written?", "By whom was this algorithm written?", "Who was written this algorithm by?", "Whom wrote this algorithm?"], answerIndex: 1, explanation: "Passive question keeps inversion before subject: `By whom + auxiliary (was) + subject + V3 (written)?`." },
  { id: "eq-17", level: "Level 3: Voice & Conditionals", topic: "Reported Speech", question: "Convert to Indirect Speech: Ananya asked me, `'Where do you live?'`", options: ["Ananya asked me where did I live.", "Ananya asked me that where I lived.", "Ananya asked me where I lived.", "Ananya told me where I live."], answerIndex: 2, explanation: "Indirect question removes `do/did`, uses statement order (`I lived`), and omits `that`." },
  { id: "eq-18", level: "Level 3: Voice & Conditionals", topic: "Reported Universal Truth", question: "The physics professor said that light ______ faster than sound.", options: ["travelled", "had travelled", "travels", "would travel"], answerIndex: 2, explanation: "Universal scientific facts stay in Simple Present (`travels`) even after a past reporting verb." },

  // Level 4: Advanced Grammar & Punctuation
  { id: "eq-19", level: "Level 4: Advanced Grammar", topic: "A Number vs The Number", question: "A large number of candidates ______ practicing daily, whereas the number of vacancies ______ fixed.", options: ["is, are", "are, is", "is, is", "are, are"], answerIndex: 1, explanation: "`A number of` (= many) takes plural verb (`are`); `The number of` (= a single count value) takes singular verb (`is`)." },
  { id: "eq-20", level: "Level 4: Advanced Grammar", topic: "Dangling Modifier", question: "Which sentence has NO dangling modifier error?", options: ["Running down the corridor, my laptop fell.", "Having compiled without warnings, we deployed the binary.", "Opening the dashboard, all my saved notes appeared clearly.", "Opening the dashboard, I saw all my saved notes appear clearly."], answerIndex: 3, explanation: "`Opening the dashboard` must be immediately followed by the person doing the opening (`I`)." },
  { id: "eq-21", level: "Level 4: Advanced Grammar", topic: "Parallelism", question: "Our internship program emphasizes learning fundamentals, building projects, and ______.", options: ["to communicate clearly", "communicating clearly", "clear communication skills to speak", "communicate clear"], answerIndex: 1, explanation: "Maintain parallel gerund structure: `learning..., building..., and communicating...`." },
  { id: "eq-22", level: "Level 4: Advanced Grammar", topic: "Punctuation & Apostrophes", question: "Identify the ONLY sentence punctuated correctly:", options: ["The database lost it's connection.", "I finished the mock test, I checked my score.", "I finished the mock test; afterwards, I reviewed my mistakes.", "My core skills include: Python, Java, and SQL."], answerIndex: 2, explanation: "(A) should be `its`; (B) is a comma splice; (D) wrongly puts colon after verb `include`; (C) correctly uses semicolon + transition." },
  { id: "eq-23", level: "Level 4: Advanced Grammar", topic: "Subjunctive Mood", question: "The security audit team recommended that every password ______ rotated every 90 days.", options: ["is", "be", "was", "to be"], answerIndex: 1, explanation: "Verbs of recommendation/requirement + `that` trigger mandative subjunctive base form (`be`)." },
  { id: "eq-24", level: "Level 4: Advanced Grammar", topic: "Inversion Connectors", question: "No sooner had the server restarted ______ traffic resumed normally.", options: ["when", "then", "than", "that"], answerIndex: 2, explanation: "`No sooner ... THAN`! (Use `when` ONLY with `Hardly / Scarcely ... when`)." },

  // Level 5: Spoken, Phrasal Verbs & Usage
  { id: "eq-25", level: "Level 5: Spoken & Usage", topic: "Eliminating Indianisms", question: "Pick the MOST natural professional sentence for an interview:", options: ["Myself Kiran, and I passed out in 2026.", "I am Kiran, and I graduated in 2026.", "Please revert back to me regarding today morning's call.", "We discussed about the React bugs together."], answerIndex: 1, explanation: "Avoid `Myself [Name]`, `passed out` (= fainted), `revert back`, `today morning`, and `discuss about`." },
  { id: "eq-26", level: "Level 5: Spoken & Usage", topic: "Preposition-Free Verbs", question: "We spent two hours trying to ______ the production outage causes.", options: ["discuss about", "discuss", "explain about", "investigate into"], answerIndex: 1, explanation: "`Discuss` is transitive and takes no `about`; say `discuss the causes` or `investigate the causes`." },
  { id: "eq-27", level: "Level 5: Spoken & Usage", topic: "Despite vs Although", question: "______ the short exam notice, she revised every key formula calmly.", options: ["Despite of", "Although of", "Despite", "In spite"], answerIndex: 2, explanation: "Use `Despite` + noun phrase (never `Despite of`) OR `In spite OF` + noun phrase." },
  { id: "eq-28", level: "Level 5: Spoken & Usage", topic: "Phrasal Verbs", question: "The senior engineer promised to ______ why the query timed out.", options: ["look into", "put off", "turn down", "break out"], answerIndex: 0, explanation: "`Look into` = investigate thoroughly (`put off` = delay, `turn down` = reject)." },
  { id: "eq-29", level: "Level 5: Spoken & Usage", topic: "Confusable Words", question: "High memory usage will negatively ______ response time, creating a noticeable ______ on users.", options: ["effect, affect", "affect, effect", "affect, affect", "effect, effect"], answerIndex: 1, explanation: "`Affect` = Verb (to influence); `Effect` = Noun (result/outcome)." },
  { id: "eq-30", level: "Level 5: Spoken & Usage", topic: "Confusable Words", question: "She requested helpful feedback (`advice`) so she could avoid ______ her focus during Round 1.", options: ["loosing", "lose", "losing", "loose"], answerIndex: 2, explanation: "Action verb is `lose` (`losing`), whereas `loose` means baggy/not tight." },
];
