// Authentic Automated Spoken-English Exam Bank (Versant / SVAR / Mettl / Superset Eloquence formats)
// Covers the 5 core live-voice tasks candidates face under strict auto-advancing timers:
//   A. Read Aloud (8 sentences · 15s speak window)
//   B. Repeat Sentence (12 audio-once sentences · 12s verbatim repeat window)
//   C. Jumbled Sentences / Sentence Builds (8 scrambled 3-chunk prompts · 15s speak)
//   D. Story Retelling (3 short 20-25s narratives · plays once · 35s retell)
//   E. Open Extempore Prompts (3 prompts · 30s prep · 45s speak)
// Plus ideal scoring benchmarks matching Pearson Versant / SHL SVAR standards.

export const REAL_COMM_SCORING_BENCHMARKS = {
  idealWpmMin: 110,
  idealWpmMax: 140,
  fillerWords: [
    "um", "umm", "uh", "uhh", "ah", "ahh", "er", "err", "hm", "hmm",
    "like", "basically", "actually", "literally", "you know", "i mean",
    "sort of", "kind of", "well yeah", "okay so",
  ],
  maxAcceptableFillersPerMin: 2,
  maxPauseSecondsTip: 2,
};

export const SVAR_READ_ALOUD = [
  {
    id: "ra-1",
    speakSeconds: 15,
    text: "Our deployment pipeline verifies automated unit tests before promoting any release to production servers.",
  },
  {
    id: "ra-2",
    speakSeconds: 15,
    text: "Please review the revised agenda carefully, and share your questions ahead of tomorrow's client meeting.",
  },
  {
    id: "ra-3",
    speakSeconds: 15,
    text: "Although remote collaboration offers flexibility, clear written documentation remains essential across distributed teams.",
  },
  {
    id: "ra-4",
    speakSeconds: 15,
    text: "Every new graduate completes four weeks of hands-on database, cloud, and security fundamentals training.",
  },
  {
    id: "ra-5",
    speakSeconds: 15,
    text: "Because customer traffic peaks on Friday evenings, maintenance windows are scheduled strictly after midnight.",
  },
  {
    id: "ra-6",
    speakSeconds: 15,
    text: "If an unexpected bottleneck slows down reporting, engineers inspect query indexes before adding extra hardware.",
  },
  {
    id: "ra-7",
    speakSeconds: 15,
    text: "Reliable communication prevents costly misunderstandings, especially when requirements shift midway through an active sprint.",
  },
  {
    id: "ra-8",
    speakSeconds: 15,
    text: "Thank you for your patience while our support team restored full service with zero data loss.",
  },
];

export const SVAR_REPEAT_SENTENCES = [
  {
    id: "rp-1",
    speakSeconds: 10,
    text: "The morning standup has been moved from nine to ten fifteen.",
  },
  {
    id: "rp-2",
    speakSeconds: 10,
    text: "Please attach your updated resume before submitting the registration form.",
  },
  {
    id: "rp-3",
    speakSeconds: 10,
    text: "Several tests failed after the overnight configuration update was merged.",
  },
  {
    id: "rp-4",
    speakSeconds: 11,
    text: "Neither the backend lead nor the interns received the access credentials.",
  },
  {
    id: "rp-5",
    speakSeconds: 11,
    text: "Always keep a quiet room ready before launching an automated voice test.",
  },
  {
    id: "rp-6",
    speakSeconds: 11,
    text: "She resolved the login timeout before the client demonstration started.",
  },
  {
    id: "rp-7",
    speakSeconds: 12,
    text: "We look forward to reviewing the revised architecture document by Friday afternoon.",
  },
  {
    id: "rp-8",
    speakSeconds: 12,
    text: "If the error rate climbs above two percent, trigger the rollback script immediately.",
  },
  {
    id: "rp-9",
    speakSeconds: 12,
    text: "Engineers who document clear assumptions save hours during future onboarding.",
  },
  {
    id: "rp-10",
    speakSeconds: 12,
    text: "Remember to close background applications so your microphone audio stays crystal clear.",
  },
  {
    id: "rp-11",
    speakSeconds: 13,
    text: "Had the team enabled automated alerts earlier, the token expiry would have been caught.",
  },
  {
    id: "rp-12",
    speakSeconds: 13,
    text: "Consistent daily practice builds calm confidence faster than cramming the night before.",
  },
];

export const SVAR_JUMBLED_BUILDS = [
  {
    id: "jb-1",
    speakSeconds: 14,
    chunks: ["before Friday evening", "the finalized report", "please submit"],
    answer: "Please submit the finalized report before Friday evening.",
  },
  {
    id: "jb-2",
    speakSeconds: 14,
    chunks: ["improved query speed", "a database index", "by ninety percent"],
    answer: "A database index improved query speed by ninety percent.",
  },
  {
    id: "jb-3",
    speakSeconds: 14,
    chunks: ["during the client demo", "calm and structured", "our presenter stayed"],
    answer: "Our presenter stayed calm and structured during the client demo.",
  },
  {
    id: "jb-4",
    speakSeconds: 15,
    chunks: ["the automated pipeline", "when tests fail", "stops deployment safely"],
    answer: "The automated pipeline stops deployment safely when tests fail.",
  },
  {
    id: "jb-5",
    speakSeconds: 15,
    chunks: ["early escalation", "with a clear workaround", "builds stakeholder trust"],
    answer: "Early escalation with a clear workaround builds stakeholder trust.",
  },
  {
    id: "jb-6",
    speakSeconds: 15,
    chunks: ["than rushing quickly", "speaking clearly", "always scores higher"],
    answer: "Speaking clearly always scores higher than rushing quickly.",
  },
  {
    id: "jb-7",
    speakSeconds: 16,
    chunks: ["for two hours", "without taking a break", "she debugged the API"],
    answer: "She debugged the API for two hours without taking a break.",
  },
  {
    id: "jb-8",
    speakSeconds: 16,
    chunks: ["the security team", "before approving release", "audited every credential"],
    answer: "The security team audited every credential before approving release.",
  },
];

export const SVAR_STORY_RETELLS = [
  {
    id: "st-1",
    speakSeconds: 35,
    title: "Story 1 • The Delayed Client Demo",
    story:
      "Last Tuesday, Rohan prepared a live demonstration for a banking client in Mumbai. Fifteen minutes before the call, the staging login server crashed because an SSL certificate had expired overnight. Instead of panicking, Rohan immediately informed his project lead, switched to a verified local recording for the walkthrough, and renewed the certificate right after the call. The client appreciated his honesty and calm backup plan, and approved the next project phase on schedule.",
    keyConcepts: ["tuesday", "rohan", "client", "mumbai", "certificate", "expired", "informed", "lead", "backup", "recording", "renewed", "approved"],
  },
  {
    id: "st-2",
    speakSeconds: 35,
    title: "Story 2 • Saving Cloud Budget",
    story:
      "During a monthly engineering review, Meera noticed the company's testing cluster bill had jumped by thirty percent. When she checked usage logs, she discovered twelve GPU machines had stayed running across four weekends because a shutdown script failed silently. She fixed the script, added daily automated alerts for idle servers, and saved the department thousands of dollars every single month.",
    keyConcepts: ["meera", "testing", "bill", "thirty", "percent", "twelve", "gpu", "weekends", "shutdown", "script", "alerts", "saved"],
  },
  {
    id: "st-3",
    speakSeconds: 35,
    title: "Story 3 • Helping a Quiet Teammate",
    story:
      "A newly joined intern named Kabir struggled silently for two days to install project dependencies on his laptop. Because he hesitated to speak up during daily standups, his assigned task fell behind. A senior mentor noticed the stall, scheduled a quick twenty-minute pairing call, resolved the version mismatch, and updated the team README so future joiners never hit the same blocker.",
    keyConcepts: ["intern", "kabir", "two", "days", "dependencies", "standup", "mentor", "twenty", "pairing", "mismatch", "readme", "future"],
  },
];

export const SVAR_EXTEMPORE_PROMPTS = [
  {
    id: "ex-1",
    prepSeconds: 30,
    speakSeconds: 45,
    prompt: "Describe a challenging project or task you worked on recently and explain how you solved it step by step.",
    sampleOutline: "Situation (10s) -> Obstacle (10s) -> Concrete action taken (15s) -> Measurable outcome & lesson (10s).",
  },
  {
    id: "ex-2",
    prepSeconds: 30,
    speakSeconds: 45,
    prompt: "How do you prioritize your work when two important deadlines fall on the very same day?",
    sampleOutline: "Quick dependency check -> Urgent/blocking item first -> Focused time-blocks -> Proactive status update.",
  },
  {
    id: "ex-3",
    prepSeconds: 30,
    speakSeconds: 45,
    prompt: "Should teams rely heavily on AI tools while writing code, or strictly limit them? Share your reasoned view.",
    sampleOutline: "Clear stance -> Speed benefit (drafting/tests) -> Risk (bugs/security) -> Balanced rule (human review + scans).",
  },
];
