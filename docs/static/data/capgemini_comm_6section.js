// Capgemini Round 1: Communication Assessment (Exact 6-Section · 28 Questions · 60 Minutes Pattern)
// Two complete non-overlapping 28-question mock sets matching the live Exceller / Superset pattern:
//   1. Verbal Ability / Grammar / Sentence Correction (10 Qs)
//   2. Situational Awareness and Response (SAR) (6 Qs)
//   3. Reading Comprehension (4 Qs)
//   4. Listening Comprehension (4 Qs, interactive audio clip + replay cap)
//   5. Business Communication / Writing (2 Email Writing Tasks with rubric grader)
//   6. Spoken Communication (2 Prompts with 100+ word speech counter & mic recorder)
// Plus verified public GitHub repositories & past 10-year archive links (2016–2026).

export const CAPGEMINI_COMM_PATTERN = {
  title: "Communication Assessment — Exam Pattern (6 Sections · 28 Questions · 60 Minutes)",
  totalQuestions: 28,
  totalMinutes: 60,
  authenticityNote:
    "Capgemini administers proprietary assessments (CoCubes, Superset Eloquence, Mercer Mettl) and does not release official answer-keyed test PDFs publicly. Every mock set below is reconstructed faithfully from candidate-reported 2024–2026 exam blueprints, verified community reports, and public GitHub placement archives.",
  sections: [
    { key: "verbal", sno: 1, title: "Verbal Ability / Grammar / Sentence Correction", count: 10, suggestedMins: 12 },
    { key: "sar", sno: 2, title: "Situational Awareness and Response", count: 6, suggestedMins: 10 },
    { key: "rc", sno: 3, title: "Reading Comprehension", count: 4, suggestedMins: 8 },
    { key: "listening", sno: 4, title: "Listening Comprehension", count: 4, suggestedMins: 8 },
    { key: "writing", sno: 5, title: "Business Communication / Writing", count: 2, suggestedMins: 12 },
    { key: "spoken", sno: 6, title: "Spoken Communication", count: 2, suggestedMins: 10 },
  ],
};

export const CAPGEMINI_COMM_SETS = [
  {
    id: "CG-COMM-28Q-SET1",
    label: "Set A • 2025–2026 Exceller Pattern",
    subtitle: "6 Sections · 28 Questions · 60 Minutes • With Audio Scripts, Email Grader & 100-Word Mic Meter",
    year: "2025-2026",
    verbal: [
      {
        id: "cga-v1",
        topic: "Error Spotting • Subject-Verb Agreement",
        question: "Identify the segment with a grammatical error:\n\"Neither the project manager / nor the senior engineers / has reviewed / the deployment checklist yet.\"",
        options: [
          "Neither the project manager",
          "nor the senior engineers",
          "has reviewed",
          "the deployment checklist yet.",
        ],
        answerIndex: 2,
        explanation: "With 'neither A nor B', the verb agrees with the CLOSER subject ('senior engineers' — plural), so 'have reviewed' is required instead of 'has reviewed'.",
        optionBreakdown: [
          { why: "Correlative opener 'Neither + singular noun phrase' is grammatically well-formed.", whenToUse: "Error would lie here only if 'neither' was paired with 'or' instead of 'nor'.", example: "Neither the lead nor the QA approved it." },
          { why: "Correctly continues 'nor + plural subject', matching standard correlative pairing.", whenToUse: "Wrong only if 'neither' were mismatched with 'and/or'.", example: "nor the senior engineers were notified." },
          { why: "CONTAINS THE ERROR: Closest subject to the verb is plural ('senior engineers'), so singular 'has reviewed' breaks agreement; change to 'have reviewed'.", whenToUse: "'has reviewed' would ONLY be right if the second subject were singular (e.g., 'Neither the engineers nor the manager has reviewed').", example: "Neither the interns nor the architect has signed off." },
          { why: "Valid object + adverbial closing; 'yet' pairs properly with present perfect.", whenToUse: "Only wrong if used with a strictly affirmative simple past verb.", example: "They completed the checklist yesterday." },
        ],
      },
      {
        id: "cga-v2",
        topic: "Sentence Correction • Parallelism",
        question: "Choose the most effective correction for the underlined segment:\n\"The new CI/CD pipeline is faster, more reliable, and handles scaling easier than the legacy script.\"",
        options: [
          "and handles scaling easier than",
          "and more scalable than",
          "and it is handling scaling more easy than",
          "and easily handles scaling as",
        ],
        answerIndex: 1,
        explanation: "Parallel structure requires matching adjective forms across a list: 'faster' (adj), 'more reliable' (adj), 'and more scalable' (adj).",
        optionBreakdown: [
          { why: "Mixes adjectives ('faster, more reliable') with a verb clause ('handles scaling easier'), plus 'easier' is misapplied as an adverb.", whenToUse: "Avoid mixing verb phrases into an adjective series.", example: "Bad: smart, helpful, and works hard." },
          { why: "Maintains crisp adjective parallelism ('faster, more reliable, and more scalable') followed by comparative 'than'.", whenToUse: "Use whenever a linking verb ('is') introduces three coordinate qualities compared against another noun.", example: "Our API is cleaner, faster, and more resilient than before." },
          { why: "Wordy present continuous breaks tense flow and uses ungrammatical 'more easy' instead of 'easier / more easily'.", whenToUse: "Never use 'more easy' in formal business writing.", example: "Use 'easier' for adjectives, 'more easily' for adverbs." },
          { why: "Breaks the comparative structure paired with 'than the legacy script' at the end ('as ... than' is unidiomatic).", whenToUse: "Use 'as ... as' only for equal comparisons, never before 'than'.", example: "It is as scalable as the cloud cluster." },
        ],
      },
      {
        id: "cga-v3",
        topic: "Grammar • Conditional Clauses",
        question: "Select the option that best completes the sentence:\n\"Had the DevOps team configured the health probes earlier, the outage _______ avoided.\"",
        options: [
          "will have been",
          "would have been",
          "would be",
          "had been",
        ],
        answerIndex: 1,
        explanation: "Inverted Third Conditional ('Had + subject + V3 ...') expresses a hypothetical past outcome requiring 'would have + V3' ('would have been').",
        optionBreakdown: [
          { why: "'will have been' is future perfect, which mismatches the unreal past condition ('Had ... configured').", whenToUse: "Use 'will have been' for future milestones before another future event.", example: "By 5 PM, the patch will have been deployed." },
          { why: "Standard Third Conditional result clause matching 'Had the team configured' (= 'If the team had configured').", whenToUse: "Use for unrealized past consequences ('If/Had + past perfect -> would have + V3').", example: "Had we cached queries, latency would have stayed low." },
          { why: "'would be' expresses a present hypothetical consequence (Mixed Conditional 'now'), not a finished past outage.", whenToUse: "Use when adding an explicit present marker like 'right now' or 'today'.", example: "Had we planned better, we would be relaxed today." },
          { why: "You cannot repeat past perfect ('had been') in the main result clause of a conditional sentence.", whenToUse: "Keep 'had + V3' strictly inside the 'if/had' condition half.", example: "If it had passed, we would have shipped." },
        ],
      },
      {
        id: "cga-v4",
        topic: "Grammar • Prepositions & Fixed Collocations",
        question: "Fill in the blank with the most appropriate option:\n\"All new hires must comply _______ the client's data-privacy protocol before accessing production logs.\"",
        options: ["to", "by", "with", "on"],
        answerIndex: 2,
        explanation: "The verb 'comply' strictly collocates with the preposition 'with' ('comply with a rule/policy').",
        optionBreakdown: [
          { why: "'comply to' is a classic non-standard error caused by confusing 'comply' with 'adhere to'.", whenToUse: "Use 'to' with 'adhere to', 'stick to', or 'conform to'.", example: "Developers must adhere to naming conventions." },
          { why: "'by' collocates with 'abide by', not 'comply'.", whenToUse: "Use 'by' with 'abide by' or passive agent phrases.", example: "Contractors abide by the NDA." },
          { why: "Exact idiomatic business collocation: 'comply with' rules, policies, standards, or requests.", whenToUse: "Always pair 'comply' / 'in compliance' with 'with'.", example: "The gateway complies with ISO 27001 standards." },
          { why: "'on' indicates a surface or topic, never rule compliance.", whenToUse: "Use 'on' with 'insist on', 'rely on', or 'focus on'.", example: "Let us focus on reducing cold starts." },
        ],
      },
      {
        id: "cga-v5",
        topic: "Sentence Correction • Dangling Modifier",
        question: "Identify the grammatically unambiguous sentence:",
        options: [
          "Reviewing the pull request carefully, several edge-case bugs were spotted immediately.",
          "Having reviewed the pull request carefully, the engineer spotted several edge-case bugs immediately.",
          "After reviewing the pull request carefully, the bugs immediately became clear to the monitor.",
          "While reviewing the pull request carefully, several edge-case bugs surfaced themselves.",
        ],
        answerIndex: 1,
        explanation: "An introductory participial phrase ('Having reviewed...') must immediately precede the actual person performing that action ('the engineer'), avoiding a dangling modifier.",
        optionBreakdown: [
          { why: "Dangling modifier: suggests 'several edge-case bugs' were reviewing the pull request!", whenToUse: "Only put bugs after the comma if a passive agent doesn't replace the doer.", example: "Bad: Walking in, the door slammed." },
          { why: "Clear cause-and-effect modifier: 'the engineer' is the logical subject who performed both reviewing and spotting.", whenToUse: "Always place the true human/system actor directly after the opening modifier comma.", example: "Having tested the endpoint, Priya merged the PR." },
          { why: "Illogical personification: suggests 'the bugs' were reviewing the pull request before becoming clear to a screen.", whenToUse: "Avoid making inanimate bugs or objects the subject of human-action modifiers.", example: "Wait until you name the engineer explicitly." },
          { why: "'bugs surfaced themselves' is unnatural phrasing and still implies bugs reviewed the PR.", whenToUse: "Always ask 'WHO did the -ing action?' and put that noun right after the comma.", example: "While reviewing the PR, I caught two typos." },
        ],
      },
      {
        id: "cga-v6",
        topic: "Grammar • Tenses & Time Sequence",
        question: "Complete the sentence accurately:\n\"By the time the stakeholders join Friday's demo, the frontend team _______ all responsive layout fixes.\"",
        options: [
          "completes",
          "will have completed",
          "had completed",
          "has completed",
        ],
        answerIndex: 1,
        explanation: "'By the time + Present Simple (future reference)' pairs with Future Perfect ('will have completed') to mark a deadline finished prior to a future moment.",
        optionBreakdown: [
          { why: "Simple present indicates habitual action, failing to capture completion BEFORE a future deadline.", whenToUse: "Use simple present for daily routines or timeless schedules.", example: "The QA team runs smoke tests every morning." },
          { why: "Future Perfect expresses that an action will already be finished BEFORE another scheduled future event ('Friday's demo').", whenToUse: "Pair 'By tomorrow / By the time + simple present' with 'will have + V3'.", example: "By Monday, we will have migrated 80% of tables." },
          { why: "Past Perfect belongs only before another PAST event ('joined'), not future ('join Friday's demo').", whenToUse: "Use 'had + V3' when the second verb is past ('joined').", example: "By the time they joined, we had fixed the bug." },
          { why: "Present Perfect relates an action completed already to NOW, rather than projecting completion before a future event.", whenToUse: "Use 'has completed' when reporting status right now.", example: "The team has completed three tickets today." },
        ],
      },
      {
        id: "cga-v7",
        topic: "Vocabulary in Context • Business English",
        question: "Select the word that fits best in formal corporate communication:\n\"To avoid misunderstandings during the client handover, please keep your API documentation _______ and free of jargon.\"",
        options: ["ambiguous", "lucid", "verbose", "obsolete"],
        answerIndex: 1,
        explanation: "'Lucid' means clear, easy to understand, and transparent — the exact opposite of jargon-heavy or confusing.",
        optionBreakdown: [
          { why: "'ambiguous' means unclear or having multiple vague interpretations — the opposite of avoiding misunderstandings.", whenToUse: "Use 'ambiguous' to warn against vague specifications.", example: "The requirement was ambiguous about timeout limits." },
          { why: "'lucid' means expressed clearly and plainly, ideal for client-facing technical documentation.", whenToUse: "Use 'lucid' / 'concise' to describe clear explanations or docs.", example: "Her architecture walkthrough was remarkably lucid." },
          { why: "'verbose' means overly wordy and bloated, which harms readability during a handover.", whenToUse: "Use 'verbose' when asking someone to trim unnecessary words or logs.", example: "Turn off verbose logging in production." },
          { why: "'obsolete' means outdated and no longer useful, which contradicts writing current handover docs.", whenToUse: "Use 'obsolete' or 'deprecated' for retired libraries or APIs.", example: "This XML endpoint is now obsolete." },
        ],
      },
      {
        id: "cga-v8",
        topic: "Error Spotting • Pronoun Case & Redundancy",
        question: "Find the part containing a grammatical error:\n\"The architectural blueprint / discussed between / you and I / needs security sign-off.\"",
        options: [
          "The architectural blueprint",
          "discussed between",
          "you and I",
          "needs security sign-off.",
        ],
        answerIndex: 2,
        explanation: "After prepositions like 'between', objective pronouns ('me', 'him', 'us') are required — 'between you and me', never 'between you and I'.",
        optionBreakdown: [
          { why: "Singular noun phrase ('blueprint') cleanly serves as main subject for singular verb 'needs'.", whenToUse: "Pluralize verb to 'need' only if subject becomes 'blueprints'.", example: "The updated guidelines need sign-off." },
          { why: "Reduced relative clause ('that was discussed between') is concise and grammatical.", whenToUse: "Valid whenever a passive participle modifies the preceding noun.", example: "The SLA agreed between vendors applies immediately." },
          { why: "CONTAINS THE ERROR: 'Between' is a preposition taking the object case; replace 'you and I' with 'you and me'.", whenToUse: "Use 'you and I' ONLY in subject position before a verb (e.g., 'You and I should pair-program').", example: "Please keep this architecture note between you and me." },
          { why: "Singular verb 'needs' agrees properly with 'The architectural blueprint'.", whenToUse: "Requires 'need' only with a plural head noun.", example: "Both modules need sign-off." },
        ],
      },
      {
        id: "cga-v9",
        topic: "Sentence Correction • Comparative & Faulty Comparison",
        question: "Choose the sentence that makes a logical, grammatically complete comparison:",
        options: [
          "The latency of Service A is significantly lower than Service B.",
          "The latency of Service A is significantly lower than that of Service B.",
          "The latency of Service A is significantly lesser than Service B's.",
          "Service A has latency much low than Service B.",
        ],
        answerIndex: 1,
        explanation: "Compare apples to apples: compare 'latency of Service A' with 'that (the latency) of Service B', not 'latency' directly against a whole service.",
        optionBreakdown: [
          { why: "Faulty comparison: compares 'latency' (a metric) directly to 'Service B' (a microservice).", whenToUse: "Fix by adding 'that of' (singular) or 'those of' (plural).", example: "Compare 'Service A is faster than Service B' OR 'Speed of A exceeds that of B'." },
          { why: "'that of Service B' cleanly substitutes for 'the latency of Service B', making both sides parallel metrics.", whenToUse: "Use 'that of' for singular uncountable nouns ('latency, speed, cost') and 'those of' for plurals ('results, salaries').", example: "Cloud costs here are lower than those of on-prem clusters." },
          { why: "'lesser' means 'minor in status/importance' rather than numerical comparison; 'lower' matches metrics like latency.", whenToUse: "Use 'lesser' only as an attributive adjective ('the lesser evil').", example: "Choose the lesser of two risks." },
          { why: "Missing comparative '-er' suffix ('much lower than'), plus 'has latency' sounds awkward.", whenToUse: "Always pair 'than' with a true comparative ('lower / higher / faster').", example: "Service A shows much lower latency than Service B." },
        ],
      },
      {
        id: "cga-v10",
        topic: "Grammar • Reported Speech & Subjunctive Requests",
        question: "Select the best formal sentence:",
        options: [
          "The client insisted that the team delivers the hotfix before midnight.",
          "The client insisted that the team deliver the hotfix before midnight.",
          "The client insisted the team for delivering the hotfix before midnight.",
          "The client insisted on that the team would deliver the hotfix.",
        ],
        answerIndex: 1,
        explanation: "Mandative subjunctive after verbs of urgency/requirement ('insist, recommend, demand, suggest + that') takes the bare base infinitive ('deliver', not 'delivers').",
        optionBreakdown: [
          { why: "Indicative 'delivers' weakens the mandatory subjunctive requirement expected in formal corporate English.", whenToUse: "Use 'insist that + noun + present tense' only when stating a disputed factual claim ('He insists that the code works').", example: "Logs show she insists that the patch works." },
          { why: "Correct mandative subjunctive: 'insisted that [singular collective: the team] [bare verb: deliver]'.", whenToUse: "Apply bare base verb after 'recommend / demand / require / suggest / insist that'.", example: "Compliance requires that every API log be encrypted." },
          { why: "'insisted someone for doing' is unidiomatic; 'insist' takes 'that + clause' or 'on + gerund'.", whenToUse: "Use 'insisted on the team delivering' if avoiding 'that'.", example: "The lead insisted on reviewing every test case." },
          { why: "Double connector 'on that' is ungrammatical in standard English.", whenToUse: "Drop 'on' before a 'that'-clause ('insisted that...').", example: "They insisted that we submit a RCA." },
        ],
      },
    ],
    sar: [
      {
        id: "cga-s1",
        topic: "Situational Awareness • Deadline Risk Escalation",
        question: "Two days before a client demo, an upstream payment API sandbox goes down and blocks integration testing of your feature. Your Tech Lead is in another client workshop. What is the BEST immediate action?",
        options: [
          "Say nothing until the demo day in hopes the sandbox magically comes back up.",
          "Immediately send a concise message to your Tech Lead and PM explaining the blocker, share a fallback mock-adapter test plan, and propose a quick sync.",
          "Rewrite the client's production payment contract yourself without informing anyone.",
          "Message the client directly blaming the payment vendor for delaying your sprint.",
        ],
        answerIndex: 1,
        explanation: "Corporate Situational Awareness prioritizes early risk visibility ('no surprises'), constructive workaround ownership, and internal escalation before external blame.",
        optionBreakdown: [
          { why: "Hiding a known blocker causes last-minute surprises on demo day — a classic red flag in Capgemini SAR.", whenToUse: "Never sit silently on external blockers past a few hours.", example: "Flag blockers early while mitigation time still exists." },
          { why: "Shows transparency, proactive mitigation (mock adapter keeps testing moving), and respects internal reporting chains.", whenToUse: "Best model whenever a dependency breaks: State blocker + Quantify impact + Offer Solution/Next step.", example: "'Hi Lead, Sandbox X returned 503 since 10 AM; I mocked responses to finish UI QA and suggest we demo with staging replay if unresolved by 4 PM.'" },
          { why: "Unauthorized changes to production contracts violate security and change-management governance.", whenToUse: "Only touch contracted specs after written lead/client sign-off.", example: "Request scope sign-off before altering interfaces." },
          { why: "Unprofessional blame-shifting and bypassing your PM/Lead breaks client communication protocol.", whenToUse: "Keep external emails factual, internal alignment first.", example: "Align internally before emailing third-party vendors or clients." },
        ],
      },
      {
        id: "cga-s2",
        topic: "Situational Awareness • Conflicting Urgent Requests",
        question: "You are halfway through a critical bug fix assigned by your Manager (due 4 PM). A senior colleague pings: 'Drop everything and prepare formatting slides for my internal presentation right now.' What should you respond?",
        options: [
          "Stop the bug fix immediately without telling your Manager so the senior colleague likes you.",
          "Ignore the colleague's message completely and mute Slack notifications.",
          "Politely explain your 4 PM Manager-assigned priority, offer to help after 4 PM, or ask if they want to check with your Manager to reprioritize.",
          "Reply angrily that slides are not part of your software engineering job description.",
        ],
        answerIndex: 2,
        explanation: "Effective workplace communication balances respect for teammates with clear boundary management around committed deliverables.",
        optionBreakdown: [
          { why: "Dropping a Manager-committed deadline causes unexpected slippage and damages reliability.", whenToUse: "Only pivot off urgent deliverables when your Manager confirms the swap.", example: "Clarify priority before switching tracks." },
          { why: "Silent ignoring leaves colleagues blocked without knowing your availability.", whenToUse: "Only delay replies during deep focus blocks after setting a status.", example: "Give a quick 1-line ETA instead of ghosting." },
          { why: "Tactful, transparent, and constructive: protects the committed bug fix while giving clear options and respect.", whenToUse: "Use whenever two urgent stakeholders ask for overlapping time.", example: "'Happy to assist — I am finishing a 4 PM P1 fix for [Manager]. Could we review slides at 4:15, or align with [Manager] if urgent?'" },
          { why: "Hostile tone creates unnecessary interpersonal friction inside cross-functional teams.", whenToUse: "Never respond defensively in written work chats.", example: "Stay objective about capacity rather than emotional about role." },
        ],
      },
      {
        id: "cga-s3",
        topic: "Situational Awareness • Receiving Constructive PR Feedback",
        question: "During your first sprint code review, a reviewer leaves 12 blunt comments pointing out duplicated logic and missing null checks in your code. How should you respond?",
        options: [
          "Argue on every comment thread explaining why your code 'works on my machine'.",
          "Delete your pull request and ask to switch projects because the team is unfriendly.",
          "Thank the reviewer, address the clear fixes promptly, and schedule a 10-minute pairing call if any architectural suggestion is unclear.",
          "Mark all 12 comments 'Resolved' without changing code so the ticket closes faster.",
        ],
        answerIndex: 2,
        explanation: "Mature engineers separate code quality from ego: appreciate review catches early, fix defects cleanly, and ask brief clarifying questions directly.",
        optionBreakdown: [
          { why: "Defensive arguments stall code quality; 'works on my machine' ignores edge cases and maintainability.", whenToUse: "Only respectfully explain design trade-offs with benchmarks or constraints.", example: "Provide context calmly if a rule has an intentional exception." },
          { why: "Overreacting to normal engineering critique signals poor emotional resilience.", whenToUse: "Treat code reviews as free mentorship.", example: "View feedback as protecting production together." },
          { why: "Demonstrates growth mindset, professional maturity, and collaborative problem solving.", whenToUse: "Ideal behavior across all technical peer reviews.", example: "'Thanks for catching those null cases! Updated lines 24–40; quick question on thread #7 when free.'" },
          { why: "Silently resolving unaddressed comments breaks trust and introduces production defects.", whenToUse: "Only mark Resolved after committing the fix or agreeing in writing.", example: "Push commit -> reply with commit hash -> resolve." },
        ],
      },
      {
        id: "cga-s4",
        topic: "Situational Awareness • Mistake Ownership in Standup",
        question: "You discover that a SQL migration script you merged yesterday accidentally dropped an index on staging, slowing QA queries by 5x. Nobody else has traced it yet. What do you do?",
        options: [
          "Wait to see if QA notices; maybe they will blame database hardware.",
          "Own the finding immediately in the team channel, share a tested rollback/re-index script, and document a pre-merge check to prevent recurrence.",
          "Quietly blame the DBA who approved the merge request.",
          "Tell QA to stop running heavy test queries on staging.",
        ],
        answerIndex: 1,
        explanation: "Early self-reporting paired with a ready fix and preventative check reflects high engineering ownership and psychological safety.",
        optionBreakdown: [
          { why: "Concealing a root cause wastes teammates' debugging hours and breaches integrity.", whenToUse: "Never hide known defects in shared environments.", example: "Speaking up early saves hours of team triage." },
          { why: "Blameless accountability: identifies the issue, supplies the exact remediation script, and hardens process.", whenToUse: "Golden standard whenever you spot your own mistake.", example: "'Team — my PR #142 omitted index idx_orders. Opening PR #145 now to restore it; ETA 10 mins.'" },
          { why: "Finger-pointing erodes team cohesion; the author owns verifying migration side effects.", whenToUse: "Do blameless root-cause analysis on process gaps, not people.", example: "Add automated SQL lint checks in CI." },
          { why: "Deflecting onto QA suppresses legitimate bug discovery before customer release.", whenToUse: "Staging exists specifically to surface performance regressions safely.", example: "Thank QA if they help catch regressions early." },
        ],
      },
      {
        id: "cga-s5",
        topic: "Situational Awareness • Unclear Client Requirements",
        question: "You receive a Jira ticket titled 'Add Export Report Button' with zero details about file format (CSV vs PDF), date filters, or user roles. The PM expects development to start today. Best step?",
        options: [
          "Guess PDF format with no permission filter and build it silently for three days.",
          "Post 3 sharp clarifying questions (format, filters, RBAC roles) tagging the BA/PM while scaffolding the UI button behind a feature flag so no time is wasted.",
          "Mark the ticket 'Blocked' and do zero work for the next two days.",
          "Copy another module's invoice template without checking whether fields match.",
        ],
        answerIndex: 1,
        explanation: "Asking structured clarifying questions avoids rework while unblocking safe non-assumptive scaffolding.",
        optionBreakdown: [
          { why: "Coding unverified assumptions often leads to 100% throwaway rework during sprint review.", whenToUse: "Never guess compliance or format specs without confirmation.", example: "Confirm acceptance criteria before finalizing output schemas." },
          { why: "Combines crisp requirement discovery with parallel forward momentum.", whenToUse: "Best agile practice for underspecified stories.", example: "Send bulleted options ('Prefer CSV or PDF? Admin-only or all users?')." },
          { why: "Waiting passively without drafting concrete questions slows velocity unnecessarily.", whenToUse: "Set 'Needs Clarification' WITH specific proposed defaults so PM can answer in 30 seconds.", example: "Propose Option A as default unless told otherwise by 2 PM." },
          { why: "Unverified copy-paste risks leaking wrong columns or insecure fields.", whenToUse: "Verify field-level data contracts before reusing templates.", example: "Check PII column rules before exporting." },
        ],
      },
      {
        id: "cga-s6",
        topic: "Situational Awareness • Credit Sharing & Team Recognition",
        question: "During a town-hall showcase, a Director praises you publicly for rescuing a lagging analytics dashboard, even though a teammate paired with you late night to optimize the SQL queries. How do you respond?",
        options: [
          "Smile and accept sole credit because public praise boosts your appraisal.",
          "Thank the Director graciously and immediately acknowledge your teammate's vital SQL query optimization that unlocked the speedup.",
          "Tell the Director the entire project was chaotic and poorly managed.",
          "Remain silent and message your teammate later hoping they don't notice.",
        ],
        answerIndex: 1,
        explanation: "Crediting collaborators publicly builds executive trust, leadership credibility, and lasting peer goodwill.",
        optionBreakdown: [
          { why: "Hoarding shared credit quickly alienates teammates who won't collaborate next crunch time.", whenToUse: "Share visibility whenever co-contributors helped ship the win.", example: "Executives admire engineers who elevate peers." },
          { why: "Gracious, confident, and team-first: highlights specific contribution rather than false modesty.", whenToUse: "Standard response whenever praised for group deliverables.", example: "'Thank you! Huge credit also to Arjun, whose index tuning cut query time from 9s to 120ms.'" },
          { why: "Venting complaints during a celebratory executive recognition moment derails goodwill.", whenToUse: "Bring process issues to private retrospectives, not town-hall spotlights.", example: "Raise improvement ideas in Sprint Retro." },
          { why: "Private thanks alone fails to correct the public record in front of leadership.", whenToUse: "Combine both: public shoutout + private thank-you.", example: "CC or tag collaborators on win summaries." },
        ],
      },
    ],
    rc: [
      {
        id: "cga-rc1",
        topic: "Reading Comprehension • Direct Fact Extraction",
        passage:
          "Global IT consultancies are moving away from monolithic five-year ERP upgrades toward composable cloud architectures. Rather than replacing core billing or supply-chain engines overnight, delivery teams wrap legacy databases in lightweight REST and event-driven APIs. This 'strangler fig' migration lets enterprises release customer-facing features every two weeks while keeping mission-critical ledgers stable. However, surveys of 400 enterprise CTOs show that technical architecture alone rarely causes delays; instead, inconsistent data governance across regional offices accounts for 62% of integration overruns.",
        question: "Why do IT consultancies wrap legacy databases in REST and event-driven APIs instead of replacing everything at once?",
        options: [
          "Because REST APIs eliminate the need for any database storage",
          "To release customer features frequently while keeping core systems stable",
          "Because CTOs prohibit all forms of cloud migration",
          "To increase regional data silos intentionally",
        ],
        answerIndex: 1,
        explanation: "The passage explicitly states that wrapping legacy engines lets teams 'release customer-facing features every two weeks while keeping mission-critical ledgers stable.'",
        optionBreakdown: [
          { why: "Contradicts passage: APIs wrap existing databases rather than eliminating storage.", whenToUse: "Only choose options supported directly by text evidence.", example: "Match wording in sentence 3 carefully." },
          { why: "Matches sentence 3 almost verbatim: frequent releases + stable ledgers via strangler-fig APIs.", whenToUse: "Exact text-backed answer for direct factual RC.", example: "Look for purpose/benefit phrases ('lets enterprises...')." },
          { why: "Distorts CTO survey finding — CTOs use cloud migrations but face data-governance delays.", whenToUse: "Reject extreme words like 'prohibit all' unless explicitly stated.", example: "Always beware 'all / never / only' traps." },
          { why: "Opposite of passage: inconsistent regional governance causes 62% of overruns, not an intended goal.", whenToUse: "Watch cause vs goal reversal traps.", example: "Separate obstacles mentioned from objectives." },
        ],
      },
      {
        id: "cga-rc2",
        topic: "Reading Comprehension • Data & Root-Cause Interpretation",
        passage:
          "Global IT consultancies are moving away from monolithic five-year ERP upgrades toward composable cloud architectures. Rather than replacing core billing or supply-chain engines overnight, delivery teams wrap legacy databases in lightweight REST and event-driven APIs. This 'strangler fig' migration lets enterprises release customer-facing features every two weeks while keeping mission-critical ledgers stable. However, surveys of 400 enterprise CTOs show that technical architecture alone rarely causes delays; instead, inconsistent data governance across regional offices accounts for 62% of integration overruns.",
        question: "According to the CTO survey mentioned in the passage, what is the primary driver behind most integration overruns?",
        options: [
          "Bugs in lightweight event-driven APIs",
          "Two-week agile release cadences",
          "Uneven data governance policies across regional offices",
          "Shortage of frontend web developers",
        ],
        answerIndex: 2,
        explanation: "The final sentence directly links 62% of integration overruns to 'inconsistent data governance across regional offices.'",
        optionBreakdown: [
          { why: "Passage states technical architecture rarely causes the delays.", whenToUse: "Note contrast words like 'However' and 'instead' — answers frequently sit right after them.", example: "'Technical architecture rarely causes delays; instead...'" },
          { why: "Presented as a positive benefit ('release every two weeks'), not an overrun driver.", whenToUse: "Check polarity: positive feature vs negative cause.", example: "Re-read clause polarity before selecting." },
          { why: "Accurate paraphrase of 'inconsistent data governance across regional offices (62%)'.", whenToUse: "Correct RC answers frequently paraphrase key phrases ('inconsistent' -> 'uneven').", example: "'inconsistent' matches 'uneven'." },
          { why: "Out of scope: frontend developer headcount is never mentioned in the text.", whenToUse: "Eliminate outside-knowledge or unmentioned concepts immediately.", example: "Stick 100% to passage scope." },
        ],
      },
      {
        id: "cga-rc3",
        topic: "Reading Comprehension • Vocabulary in Context",
        passage:
          "Global IT consultancies are moving away from monolithic five-year ERP upgrades toward composable cloud architectures. Rather than replacing core billing or supply-chain engines overnight, delivery teams wrap legacy databases in lightweight REST and event-driven APIs. This 'strangler fig' migration lets enterprises release customer-facing features every two weeks while keeping mission-critical ledgers stable. However, surveys of 400 enterprise CTOs show that technical architecture alone rarely causes delays; instead, inconsistent data governance across regional offices accounts for 62% of integration overruns.",
        question: "As used in the opening sentence, what does the word 'monolithic' most nearly mean?",
        options: [
          "Modular and independently deployable",
          "Single, rigid, all-in-one and slow to change",
          "Built exclusively using open-source code",
          "Automated through conversational AI agents",
        ],
        answerIndex: 1,
        explanation: "Contrasted with 'composable' and 'every two weeks', 'monolithic' refers to huge, tightly coupled all-in-one systems requiring multi-year overhauls.",
        optionBreakdown: [
          { why: "That defines 'composable' (the contrast), not 'monolithic'.", whenToUse: "Use 'moving away from X toward Y' contrast clues to determine antonyms.", example: "From monolithic -> toward composable." },
          { why: "Accurately captures 'monolithic': massive single-block structure taking five years to upgrade.", whenToUse: "Decode unfamiliar words using surrounding adjectives ('five-year upgrades', 'replacing overnight').", example: "Monolith = single giant block." },
          { why: "Unrelated licensing term never implied by system architecture contrast.", whenToUse: "Keep definition aligned with structural context.", example: "Focus on structural size/flexibility." },
          { why: "Unmentioned buzzword outside the passage.", whenToUse: "Ignore flashy distractor terms absent from the text.", example: "Verify word roots: mono = one, lith = stone." },
        ],
      },
      {
        id: "cga-rc4",
        topic: "Reading Comprehension • Author Inference",
        passage:
          "Global IT consultancies are moving away from monolithic five-year ERP upgrades toward composable cloud architectures. Rather than replacing core billing or supply-chain engines overnight, delivery teams wrap legacy databases in lightweight REST and event-driven APIs. This 'strangler fig' migration lets enterprises release customer-facing features every two weeks while keeping mission-critical ledgers stable. However, surveys of 400 enterprise CTOs show that technical architecture alone rarely causes delays; instead, inconsistent data governance across regional offices accounts for 62% of integration overruns.",
        question: "Which recommendation would the author most strongly agree with for an enterprise starting an ERP modernization?",
        options: [
          "Delete all legacy databases on Day 1 before writing API contracts",
          "Establish unified cross-regional data standards alongside incremental API wrapping",
          "Skip bi-weekly customer releases until the fifth year of migration",
          "Ignore governance policies so developers can deploy faster",
        ],
        answerIndex: 1,
        explanation: "Combines the passage's two core themes: incremental 'strangler fig' API wrapping + solving the #1 bottleneck (regional data governance).",
        optionBreakdown: [
          { why: "Directly contradicts gradual wrapping and ledger stability.", whenToUse: "Discard recommendations violating core text logic.", example: "Text warns against replacing engines overnight." },
          { why: "Synthesizes the architectural strategy (incremental APIs) + organizational bottleneck (unified data governance).", whenToUse: "Look for main-idea + warning synthesis in 'Which recommendation would the author agree with?' questions.", example: "Fix the 62% bottleneck while keeping gradual delivery." },
          { why: "Contradicts the explicit goal of delivering features every two weeks.", whenToUse: "Author prefers fast incremental value.", example: "Two-week releases are a stated advantage." },
          { why: "Directly worsens the exact 62% overrun cause highlighted in the survey.", whenToUse: "Never advise ignoring a stated root problem.", example: "Governance enables integration speed." },
        ],
      },
    ],
    listening: [
      {
        id: "cga-l1",
        speaker: "Ananya Verma (Delivery Lead)",
        title: "Clip 1 • Production Cutover Briefing",
        replayLimit: 2,
        audioScript:
          "Good morning team, quick update from Ananya. Our database schema migration originally planned for Saturday at 10 AM has been moved forward to Friday night at 11:30 PM because the European banking client begins quarterly reconciliation early Saturday morning. Please freeze all non-critical UI pull requests by Thursday 6 PM so QA can finish smoke validation before Friday afternoon.",
        question: "Why was the database migration moved from Saturday morning to Friday at 11:30 PM?",
        options: [
          "Because the QA team is on leave on Saturday",
          "Because the European client starts quarterly reconciliation early Saturday morning",
          "Because UI pull requests failed code review on Thursday",
          "To give developers extra weekend time off",
        ],
        answerIndex: 1,
        explanation: "The audio states explicitly: 'because the European banking client begins quarterly reconciliation early Saturday morning.'",
        optionBreakdown: [
          { why: "QA is actively running smoke validation Thursday–Friday; leave is never mentioned.", whenToUse: "Listen specifically for 'because / since / due to' causal phrases.", example: "Trigger phrase: '...moved forward because...'." },
          { why: "Exact stated reason from the audio clip.", whenToUse: "Write short shorthand cues while listening: 'Fri 11:30PM <- EU reconciliation Sat AM'.", example: "Catch actor + reason pair." },
          { why: "Thursday 6 PM PR freeze is an action item for QA smoke tests, not a failure reason.", whenToUse: "Distinguish action items ('Please freeze...') from root causes ('because...').", example: "Map each timestamp to its clause." },
          { why: "Plausible-sounding assumption, never spoken in the briefing.", whenToUse: "Only trust words actually spoken in the clip.", example: "Avoid inventing unstated motives." },
        ],
      },
      {
        id: "cga-l2",
        speaker: "Client Support Voicemail (David Chen)",
        title: "Clip 2 • Client Escalation Voicemail",
        replayLimit: 2,
        audioScript:
          "Hi, this is David Chen from Northstar Retail calling at 2:15 PM. Our warehouse barcode scanners have been timing out whenever an operator searches SKUs starting with zero. This is slowing dispatch down at our Chicago hub, though manual entry still works as a temporary workaround. Please send my point of contact, Riya, an ETA for a hotfix before 5 PM today.",
        question: "What immediate action does David Chen request at the end of his voicemail?",
        options: [
          "Shut down the Chicago warehouse completely",
          "Replace all barcode scanner hardware tonight",
          "Send Riya an ETA for a hotfix before 5 PM today",
          "Disable manual entry across all warehouses",
        ],
        answerIndex: 2,
        explanation: "David closes cleanly: 'Please send my point of contact, Riya, an ETA for a hotfix before 5 PM today.'",
        optionBreakdown: [
          { why: "Warehouse is slowed down, not shut down — manual entry still works.", whenToUse: "Note contrast words like 'though' capturing current workaround status.", example: "Workaround active -> operations continue." },
          { why: "Issue is specific to SKUs starting with zero (classic leading-zero integer/string parsing bug!), not hardware failure.", whenToUse: "Pay attention to symptom scope.", example: "Software bug on zero-prefixed SKUs." },
          { why: "Matches exact person ('Riya'), deliverable ('ETA for hotfix'), and deadline ('before 5 PM today').", whenToUse: "Record Names + Times + Verbs whenever listening to voicemails.", example: "Notes: 'Riya | hotfix ETA | <5PM'." },
          { why: "Manual entry is their temporary lifeline — disabling it would worsen impact.", whenToUse: "Notice what works vs what fails.", example: "Keep workaround until hotfix ships." },
        ],
      },
      {
        id: "cga-l3",
        speaker: "HR Compliance Update (Vikram Nair)",
        title: "Clip 3 • Mandatory Security Onboarding",
        replayLimit: 2,
        audioScript:
          "Hello 2026 campus joiners, Vikram here from Talent Onboarding. Your cloud sandbox accounts will only be provisioned after you complete Module 3 of Data Privacy Training and upload your signed NDA on the Superset portal. Remember, passing Modules 1 and 2 alone does not trigger provisioning — HR runs the access batch every Wednesday at noon.",
        question: "Which two requirements must a fresher finish before Wednesday noon to receive cloud sandbox access?",
        options: [
          "Complete Modules 1–2 and email the Project Director directly",
          "Complete Module 3 of Data Privacy Training and upload the signed NDA on Superset",
          "Wait three weeks and request access from IT Helpdesk",
          "Attend an in-person workshop and reset their laptop OS",
        ],
        answerIndex: 1,
        explanation: "Vikram stresses BOTH conditions: completing Module 3 (1 & 2 alone aren't enough!) AND uploading the signed NDA on Superset.",
        optionBreakdown: [
          { why: "Clip explicitly warns 'passing Modules 1 and 2 alone does not trigger provisioning' — classic listening negation trap!", whenToUse: "Listen extra closely when speakers say 'alone does not / however / not just'.", example: "Negation statements frequently test attention." },
          { why: "Exact dual requirement specified for automated Wednesday noon batch provisioning.", whenToUse: "Track checklist items signaled by 'only after X and Y'.", example: "Checklist: Mod 3 + NDA upload." },
          { why: "Batch runs weekly on Wednesdays at noon, not three weeks.", whenToUse: "Log exact day/time schedule words.", example: "'every Wednesday at noon'." },
          { why: "Neither laptop reset nor in-person workshop was mentioned.", whenToUse: "Eliminate unmentioned details.", example: "Cross-check nouns heard." },
        ],
      },
      {
        id: "cga-l4",
        speaker: "Sprint Retrospective Sync (Meera & Kabir)",
        title: "Clip 4 • Engineering Sync Dialogue",
        replayLimit: 2,
        audioScript:
          "Meera: Kabir, did increasing our automated unit test coverage from 45% to 82% slow down sprint velocity? Kabir: Actually, story completion dipped only 5% in week one while engineers wrote fixtures, but production bug tickets dropped by half in Sprint 4, saving nearly twelve hours of hotfix work.",
        question: "According to Kabir, what was the long-term impact of raising unit test coverage to 82%?",
        options: [
          "Sprint velocity collapsed permanently by 50%",
          "Production bug tickets dropped by half, saving roughly 12 hours of hotfixes",
          "Engineers refused to write any more automated fixtures",
          "Production bugs doubled despite higher coverage",
        ],
        answerIndex: 1,
        explanation: "Kabir explains the slight week-1 5% dip paid off in Sprint 4: production bug tickets fell by 50%, saving ~12 hours of hotfix time.",
        optionBreakdown: [
          { why: "Distorts two numbers: story completion dipped ONLY 5% in week 1, while BUGS dropped by 50% (half).", whenToUse: "Separate WHICH metric had which percentage!", example: "Velocity: -5% wk1 | Bugs: -50% Sprint 4." },
          { why: "Exact summary of Kabir's outcome metrics.", whenToUse: "Draw quick two-column notes for before vs after figures.", example: "Cov 45->82% -> -50% bugs, +12h saved." },
          { why: "Engineers actively wrote fixtures in week 1; zero refusal mentioned.", whenToUse: "Never invent conflict absent from tone.", example: "Note collaborative tone." },
          { why: "Opposite direction trap ('dropped by half' vs 'doubled').", whenToUse: "Always mark ↑ vs ↓ arrows while taking shorthand audio notes.", example: "Bugs ↓ 50%." },
        ],
      },
    ],
    writing: [
      {
        id: "cga-w1",
        title: "Task 1 • Follow-Up Email on Delayed UAT Sign-off",
        prompt:
          "Write a formal email to a client QA Lead (Ms. Priya Menon) politely following up on User Acceptance Testing (UAT) sign-off for Module B, which is two days overdue and risks delaying Friday's release cutover. Include clear next steps and offer a quick walkthrough call.",
        minWords: 65,
        maxWords: 150,
        requiredElements: [
          { label: "Clear Subject Line (starts with 'Subject:')", pattern: "subject\\s*:" },
          { label: "Formal Salutation ('Dear ...' / 'Hello ...')", pattern: "(dear|hello|hi)\\s+[a-z]" },
          { label: "Mentions UAT Sign-off / Delay + Friday Cutover Impact", pattern: "(uat|sign-?off|testing|release|friday|cutover)" },
          { label: "Actionable Offer / Timeline (Call / Date / Response)", pattern: "(call|sync|walkthrough|today|confirm|by\\s+)" },
          { label: "Professional Sign-off ('Best regards' / 'Sincerely')", pattern: "(regards|sincerely|thanks|best,)" },
        ],
        modelEmail: `Subject: Follow-Up: UAT Sign-Off for Module B Ahead of Friday Release

Dear Priya,

I hope your week is going well. I am writing to follow up on the User Acceptance Testing (UAT) sign-off for Module B, which was scheduled for completion on Tuesday.

Because our production release freeze is set for Thursday evening ahead of Friday's cutover, receiving your confirmation today will help us stay on track and resolve any final edge cases promptly. If your team has encountered any blockers or requires a brief screen-share walkthrough of the updated test scenarios, I would be happy to join a 15-minute call at your convenience this afternoon.

Could you please share the current status or expected sign-off time by 4:00 PM today? Thank you for your continued support.

Best regards,
Aarav Sharma
Software Analyst`,
      },
      {
        id: "cga-w2",
        title: "Task 2 • Escalating a Post-Deployment Latency Spike",
        prompt:
          "Draft a crisp status update email to your Project Manager (Mr. Rohan Kulkarni) informing him about a temporary latency spike in the Reporting API after today's deployment, summarizing root cause (missing DB index on reports table), current workaround/mitigation, and exact ETA for permanent fix.",
        minWords: 65,
        maxWords: 150,
        requiredElements: [
          { label: "Clear Subject Line ('Subject:')", pattern: "subject\\s*:" },
          { label: "Formal Salutation ('Dear Rohan' / 'Hi Rohan')", pattern: "(dear|hello|hi)\\s+[a-z]" },
          { label: "States Root Cause + Mitigation/Workaround", pattern: "(latency|index|cause|workaround|mitigat|rollback|fix)" },
          { label: "Provides Specific ETA / Next Check-In Time", pattern: "(eta|pm|am|hour|min|by\\s+)" },
          { label: "Professional Sign-off", pattern: "(regards|sincerely|thanks|best,)" },
        ],
        modelEmail: `Subject: Status Update: Reporting API Latency Spike & Mitigation Plan

Dear Rohan,

I wanted to update you proactively on a latency spike observed on the Reporting API following this morning's release. Queries fetching monthly summaries are averaging 4.2 seconds instead of our normal 350 milliseconds.

Root-cause investigation identified a missing composite index on the staging-synced reports table. To protect user experience immediately, I have enabled short-term response caching while preparing the additive index migration script with QA validation underway.

The permanent index patch will be deployed during our low-traffic window at 2:00 PM today, after which latency should return below 400 milliseconds. I will send a confirmation update once post-patch metrics stabilize.

Best regards,
Aarav Sharma
Backend Engineer`,
      },
    ],
    spoken: [
      {
        id: "cga-sp1",
        title: "Spoken Prompt 1 • Learning a Tool Rapidly Under Pressure",
        prepSeconds: 45,
        speakSeconds: 90,
        minWords: 100,
        prompt:
          "Tell us about a time when you had to learn a completely new technology, tool, or programming concept quickly under a tight deadline. How did you plan your learning, and what was the final result?",
        tipChecklist: [
          "Context (20 words): Name the exact project, deadline, and unfamiliar tool.",
          "Action Plan (45 words): Explain how you broke docs/examples into small working tests.",
          "Verification & Obstacle (25 words): Share one bug or hurdle you debugged along the way.",
          "Outcome & Reflection (25 words): Quantify final result + takeaway habit for Capgemini teams.",
        ],
        modelScript:
          "During my final-year engineering capstone, our backend team needed to containerize three microservices using Docker just forty-eight hours before evaluation because our local laptop setups behaved differently on the testing server. Although I had never written a Dockerfile before, I created a clear four-step plan rather than reading dense textbooks blindly. First, I followed the official quick-start guide to run a single Python container locally. Second, I mapped out ports and environment variables on paper so I understood networking cleanly. When the database container initially failed to connect due to a bridge hostname issue, I inspected logs and fixed it with Docker Compose service names. As a result, all three services booted reliably with one command on demo day, earning top marks and teaching me how hands-on sandboxing accelerates onboarding on unfamiliar enterprise stacks.",
      },
      {
        id: "cga-sp2",
        title: "Spoken Prompt 2 • AI Code Assistants vs Human Engineering Judgment",
        prepSeconds: 45,
        speakSeconds: 90,
        minWords: 100,
        prompt:
          "AI coding assistants can generate functions in seconds. Explain why human engineers remain essential for reviewing, securing, and validating AI-generated code in enterprise software delivery.",
        tipChecklist: [
          "Direct Stance (20 words): Agree AI accelerates boilerplate while human judgment owns quality.",
          "Concrete Technical Risks (45 words): Mention subtle boundary bugs, security/PII leaks, or wrong complexity.",
          "Review Workflow (30 words): Describe unit tests, constraint checks, and readable maintainable code.",
          "Conclusion (20 words): Summarize Copilot + Careful Engineer = fastest safe enterprise velocity.",
        ],
        modelScript:
          "While modern AI assistants dramatically accelerate writing boilerplate functions and unit tests, human engineers remain indispensable as the ultimate owners of correctness, security, and architecture. Large language models generate statistically likely code patterns rather than reasoning against live business constraints or company compliance policies. For example, an assistant may produce a working sorting helper that accidentally uses quadratic time on large datasets, forgets null checks on negative numbers, or suggests a deprecated library with known security vulnerabilities. In enterprise consulting environments, a developer must never copy-paste code blindly. Instead, engineers add real value by defining sharp constraints upfront, inspecting every branch for off-by-one and boundary defects, writing adversarial edge-case tests, and protecting sensitive client data from ever entering public prompts. Combining AI generation speed with disciplined human verification delivers trustworthy software sustainably.",
      },
    ],
  },
  {
    id: "CG-COMM-28Q-SET2",
    label: "Set B • 2024–2026 Superset Variant",
    subtitle: "6 Sections · 28 Completely Fresh Questions · 60 Minutes • Real Corporate Workplace Focus",
    year: "2024-2026",
    verbal: [
      {
        id: "cgb-v1",
        topic: "Error Spotting • Collective Nouns & Quantities",
        question: "Find the segment containing a grammatical error:\n\"A series of security audits / were conducted / across all regional cloud clusters / last quarter.\"",
        options: [
          "A series of security audits",
          "were conducted",
          "across all regional cloud clusters",
          "last quarter.",
        ],
        answerIndex: 1,
        explanation: "'A series of + plural noun' takes a SINGULAR verb ('was conducted'), because the head noun is singular 'series'.",
        optionBreakdown: [
          { why: "Standard collective noun phrase where 'A series' is the true grammatical subject.", whenToUse: "Distinguish head noun ('A series') from prepositional object ('of audits').", example: "A stack of tickets awaits triage." },
          { why: "CONTAINS THE ERROR: 'A series' is singular, so replace 'were conducted' with 'was conducted'.", whenToUse: "Use plural 'were' only if it said 'Two series' or 'Several audits were conducted'.", example: "A variety of cloud tools was evaluated." },
          { why: "Valid prepositional location phrase.", whenToUse: "Correct usage of 'across all' with plural noun 'clusters'.", example: "Deployed across three availability zones." },
          { why: "Valid past-time marker consistent with passive past ('was conducted').", whenToUse: "Matches specific finished timeframe.", example: "Completed in Q3." },
        ],
      },
      {
        id: "cgb-v2",
        topic: "Sentence Correction • Correlative Conjunctions",
        question: "Choose the sentence that uses correlative conjunctions correctly:",
        options: [
          "Not only did the microservice reduce memory usage, but also improved response speed.",
          "The microservice not only reduced memory usage but also improved response speed.",
          "Scarcely had the server restarted than traffic spiked immediately.",
          "Hardly the build succeeded when QA found another UI typo.",
        ],
        answerIndex: 1,
        explanation: "Parallel placement puts 'not only' right before past verb 'reduced', matching 'but also' right before past verb 'improved'.",
        optionBreakdown: [
          { why: "Imbalanced subject: 'Not only did the microservice reduce...' lacks a subject ('it') before 'improved' after 'but also'.", whenToUse: "With subject-verb inversion after 'Not only', put 'but it also...' in clause 2.", example: "Not only did it reduce cost, but it also improved speed." },
          { why: "Clean parallelism: subject ('The microservice') governs both matching past verbs ('not only reduced ... but also improved ...').", whenToUse: "Place correlatives directly before identical grammatical units (verb + verb or noun + noun).", example: "Python is both expressive and versatile." },
          { why: "'Scarcely / Hardly' ALWAYS pair with 'when', whereas 'No sooner' pairs with 'than'.", whenToUse: "Memorize pair: 'No sooner ... than' vs 'Hardly / Scarcely ... when'.", example: "Scarcely had we merged when CI ran." },
          { why: "Missing inversion after leading negative adverb 'Hardly' ('Hardly had the build succeeded when...').", whenToUse: "When 'Hardly / Never / Rarely' starts a sentence, invert helper verb before subject.", example: "Rarely have we seen zero bugs on launch." },
        ],
      },
      {
        id: "cgb-v3",
        topic: "Grammar • Uncountable Corporate Nouns",
        question: "Select the grammatically accurate sentence:",
        options: [
          "Our lead architect gave us several helpful advices on scaling PostgreSQL.",
          "The client provided two important informations about GDPR retention rules.",
          "The operations desk shared valuable feedback regarding automated alerts.",
          "We ordered new networking equipments for the Hyderabad lab.",
        ],
        answerIndex: 2,
        explanation: "'Advice', 'information', 'feedback', and 'equipment' are uncountable nouns in standard English and never take plural '-s' or 'many/several'.",
        optionBreakdown: [
          { why: "Error: 'advice' is uncountable — never write 'advices' or 'several advices'; say 'several pieces of advice'.", whenToUse: "Always pair uncountable nouns with 'some / valuable / pieces of'.", example: "She gave practical advice." },
          { why: "Error: 'information' never pluralizes to 'informations'; write 'two pieces of information'.", whenToUse: "Keep 'information' strictly singular in form.", example: "No sensitive information was exposed." },
          { why: "Grammatically spotless: uncountable 'feedback' modified cleanly by 'valuable' and paired with singular noun syntax.", whenToUse: "Follow same rule for 'feedback, software, hardware, knowledge, training'.", example: "Constructive feedback improves every sprint." },
          { why: "Error: 'equipment' never takes '-s' ('equipments' is incorrect).", whenToUse: "Say 'new networking equipment' or 'pieces of equipment'.", example: "Lab equipment arrived safely." },
        ],
      },
      {
        id: "cgb-v4",
        topic: "Grammar • Modals & Politeness Registers",
        question: "Which sentence best expresses a polite, formal request to a senior stakeholder?",
        options: [
          "Send me the revised SLA contract right now.",
          "Would you mind sharing the revised SLA contract before tomorrow noon?",
          "You better send the SLA contract quickly to avoid trouble.",
          "Can't you send the revised contract before tomorrow?",
        ],
        answerIndex: 1,
        explanation: "'Would you mind + gerund (-ing)' is an indirect polite interrogative ideal for external clients or senior leadership.",
        optionBreakdown: [
          { why: "Blunt imperative sounds demanding when addressing senior stakeholders.", whenToUse: "Reserve bare imperatives for emergency instructions or neutral technical checklists.", example: "Wait: 'Run npm install' inside docs." },
          { why: "Courteous, specific deadline ('before tomorrow noon'), and uses standard polite modal phrasing ('Would you mind + -ing').", whenToUse: "Always pair 'Would you mind' with '-ing' form ('sharing', 'confirming'), never bare infinitive.", example: "Would you mind approving the ticket when convenient?" },
          { why: "'You better...' carries a threatening conversational tone inappropriate in business English.", whenToUse: "Avoid in emails completely.", example: "Replace with 'Kindly share...' or 'Could you please...'." },
          { why: "Negative question ('Can't you...') implies impatience and accusation.", whenToUse: "Use positive modal requests ('Could you...') in workplace emails.", example: "Could you confirm whether Friday works?" },
        ],
      },
      {
        id: "cgb-v5",
        topic: "Grammar • Active vs Passive Clarity",
        question: "Choose the sentence that converts the following active directive cleanly into formal passive voice:\n\"Security engineers must rotate all API secrets every ninety days.\"",
        options: [
          "All API secrets must be rotated by security engineers every ninety days.",
          "All API secrets must rotated by security engineers every ninety days.",
          "Every ninety days security engineers must rotating all API secrets.",
          "All API secrets are being must rotated every ninety days.",
        ],
        answerIndex: 0,
        explanation: "Modal passive formula is: 'Object + modal (must) + be + past participle (rotated)'.",
        optionBreakdown: [
          { why: "Follows exact modal passive transformation cleanly without altering tense or meaning.", whenToUse: "Use 'modal + be + V3' when shifting focus from actor to policy asset.", example: "Access tokens must be encrypted at rest." },
          { why: "Missing mandatory auxiliary 'be' between 'must' and past participle 'rotated'.", whenToUse: "Always include 'be' in modal passive clauses.", example: "Files should be backed up daily." },
          { why: "Grammatically broken ('must rotating') and stays in active word order.", whenToUse: "Modals take base verb or 'be + V3', never '-ing' directly.", example: "Must audit -> must be audited." },
          { why: "Nonsense stacking of progressive 'are being' with modal 'must'.", whenToUse: "Never combine 'are being' and 'must' consecutively.", example: "Keys are being rotated right now (no modal)." },
        ],
      },
      {
        id: "cgb-v6",
        topic: "Vocabulary • Precision & Tone",
        question: "Select the word that best fits the sentence:\n\"Because telemetry showed zero errors across 10,000 test transactions, the release panel granted _______ approval to launch.\"",
        options: ["hesitant", "unanimous", "negligent", "trivial"],
        answerIndex: 1,
        explanation: "'Unanimous' means fully agreed upon by every member of the panel without objection.",
        optionBreakdown: [
          { why: "'hesitant' contradicts 'zero errors across 10,000 test transactions'.", whenToUse: "Use 'hesitant' when risk or doubt causes delay.", example: "Auditors were hesitant before seeing logs." },
          { why: "'unanimous' conveys complete agreement across a panel backed by strong test evidence.", whenToUse: "Use for committee decisions where everyone votes yes.", example: "The board gave unanimous sign-off." },
          { why: "'negligent' means careless — positive test evidence proves diligence, not negligence.", whenToUse: "Use 'negligent' to describe skipped safety steps.", example: "Skipping backups before schema drop is negligent." },
          { why: "'trivial' means minor/unimportant, mismatching a formal production launch decision.", whenToUse: "Use 'trivial' for tiny fixes like spelling corrections.", example: "A trivial whitespace change." },
        ],
      },
      {
        id: "cgb-v7",
        topic: "Grammar • Who vs Whom & Relative Pronouns",
        question: "Fill in the blank cleanly:\n\"The enterprise architect _______ you emailed yesterday has approved our caching proposal.\"",
        options: ["who", "whom", "which", "whose"],
        answerIndex: 1,
        explanation: "Because 'you emailed [him/her]' places the pronoun in the OBJECT position of 'emailed', 'whom' is standard formal written English.",
        optionBreakdown: [
          { why: "'who' is for subject position ('who emailed you'), whereas here 'you' is the subject doing the emailing.", whenToUse: "Quick trick: replace with 'he/she' -> 'who'; replace with 'him/her' -> 'whom'.", example: "The mentor who guided us retired." },
          { why: "Formal object pronoun matching 'you emailed HIM/HER'.", whenToUse: "Use 'whom' directly after prepositions ('to whom, with whom') or when someone receives the verb action.", example: "To whom should I escalate?" },
          { why: "'which' refers strictly to things/animals, never to people ('architect').", whenToUse: "Use 'which / that' for modules, tools, or documents.", example: "The proposal that you emailed passed." },
          { why: "'whose' expresses possession ('whose laptop / whose team'), absent here.", whenToUse: "Pair 'whose' immediately with a possessed noun.", example: "The engineer whose PR merged is away." },
        ],
      },
      {
        id: "cgb-v8",
        topic: "Sentence Correction • Countable vs Amount/Number",
        question: "Identify the error-free sentence:",
        options: [
          "We need to minimize the amount of failing build pipelines this week.",
          "The number of customer support tickets have fallen dramatically since the UI fix.",
          "The number of customer support tickets has fallen dramatically since the UI fix.",
          "Fewer downtime was recorded after migrating to multi-zone hosting.",
        ],
        answerIndex: 2,
        explanation: "'The number of + plural noun' takes a SINGULAR verb ('has fallen'), whereas 'fewer' counts countable items and 'less / amount of' covers uncountables.",
        optionBreakdown: [
          { why: "Use 'number of' for countable plural nouns ('pipelines'), never 'amount of'.", whenToUse: "'Amount of' goes only with uncountable nouns ('amount of traffic / memory').", example: "Reduce the amount of network traffic." },
          { why: "'The number of...' refers to a single numerical figure, so plural 'have fallen' disagrees with singular 'number'.", whenToUse: "Distinguish 'The number of X HAS' (singular metric) vs 'A number of developers HAVE' (= several).", example: "A number of bugs were patched." },
          { why: "Spotless grammar: 'The number of [tickets] has fallen' uses singular 'has' properly.", whenToUse: "Golden exam rule: THE number + Singular verb; A number + Plural verb.", example: "The number of automated tests has doubled." },
          { why: "'downtime' is uncountable, so it requires 'Less downtime', not 'Fewer downtime'.", whenToUse: "'Fewer' = countable ('fewer incidents'); 'Less' = uncountable ('less downtime').", example: "Fewer outages meant less downtime." },
        ],
      },
      {
        id: "cgb-v9",
        topic: "Error Spotting • Comparison Double Marking",
        question: "Spot the segment containing an error:\n\"Our updated billing engine / runs much more faster / than the legacy batch job / used last year.\"",
        options: [
          "Our updated billing engine",
          "runs much more faster",
          "than the legacy batch job",
          "used last year.",
        ],
        answerIndex: 1,
        explanation: "Double comparative error: never stack 'more' with '-er' ('more faster'). Write 'runs much faster'.",
        optionBreakdown: [
          { why: "Valid singular subject phrase.", whenToUse: "Paired properly with singular verb 'runs'.", example: "Our caching service runs smoothly." },
          { why: "CONTAINS THE ERROR: 'more faster' double-marks comparison; use 'runs much faster'.", whenToUse: "Use 'more' only with multi-syllable words without '-er' ('more reliably').", example: "It processes invoices much faster now." },
          { why: "Correct comparative conjunction 'than' linking the second noun phrase.", whenToUse: "Check right after comparatives ('faster than', 'cleaner than').", example: "Safer than before." },
          { why: "Clean reduced clause modifying 'batch job' ('that was used last year').", whenToUse: "Concise participle modifier.", example: "The script written last month works." },
        ],
      },
      {
        id: "cgb-v10",
        topic: "Sentence Arrangement • Logical Coherence",
        question: "Arrange (P, Q, R, S) into a clear formal business sentence:\n(P) before merging into the release branch / (Q) every developer must verify / (R) against edge-case test suites / (S) that their local changes pass",
        options: ["Q-S-R-P", "Q-R-S-P", "P-Q-R-S", "S-Q-R-P"],
        answerIndex: 0,
        explanation: "Read Q-S-R-P: 'Every developer must verify (Q) that their local changes pass (S) against edge-case test suites (R) before merging into the release branch (P).'",
        optionBreakdown: [
          { why: "Logical Subject-Verb-Object-Purpose flow: 'must verify that changes pass against suites before merging'.", whenToUse: "Check connector chains: 'verify' predicts 'that...', 'pass' pairs with 'against...'.", example: "Subject -> Modal -> Complement clause -> Condition." },
          { why: "Breaks 'verify + that' complement placement and separates 'pass' from its target.", whenToUse: "Track transitive verb targets first.", example: "Verify THAT X passes BEFORE Y." },
          { why: "'before merging ... every developer must verify against suites that their local changes pass' misplaces adverbial phrase weirdly before 'that'.", whenToUse: "Keep 'that their changes pass' tied cleanly to 'verify'.", example: "Put 'against' after 'pass'." },
          { why: "Starts with dependent 'that'-clause lacking an introductory main subject and verb.", whenToUse: "Find the main subject ('every developer') for openers unless a clear time adverb starts.", example: "Identify Subject Noun Phrase immediately." },
        ],
      },
    ],
    sar: [
      {
        id: "cgb-s1",
        topic: "Situational Awareness • Sensitive Data Safety (PII)",
        question: "While debugging a slow user-search issue, a teammate pastes real customer Aadhaar numbers and production API keys into a public chatbot to generate a regex. What should you do?",
        options: [
          "Say nothing because it solves the bug faster.",
          "Alert the teammate privately to stop immediately, revoke/rotate any exposed API key per security protocol, and notify your Lead/InfoSec.",
          "Post a screenshot mocking the teammate in the company random channel.",
          "Copy the same customer data into your own AI session to compare answers.",
        ],
        answerIndex: 1,
        explanation: "Strict Data Privacy & InfoSec compliance (huge Capgemini pillar): PII or secrets pasted into external tools require immediate key rotation and responsible incident reporting.",
        optionBreakdown: [
          { why: "Leaving leaked production API keys active creates a severe client compliance breach.", whenToUse: "Never trade InfoSec compliance for short-term debugging speed.", example: "Always anonymize payloads using synthetic fake data." },
          { why: "Protects client data cleanly: stops the leak, triggers immediate key rotation, and follows InfoSec escalation.", whenToUse: "Essential protocol whenever secrets or PII touch external tools.", example: "Always use dummy sample rows (`user_1@example.com`) for regex prompting." },
          { why: "Public shaming violates workplace professionalism while wasting critical credential-rotation minutes.", whenToUse: "Focus fast on containment and InfoSec, never mockery.", example: "Keep security corrections discreet and swift." },
          { why: "Compounds the data breach twice over!", whenToUse: "Replace real records with synthetic strings first.", example: "Test regex against mocked IDs locally." },
        ],
      },
      {
        id: "cgb-s2",
        topic: "Situational Awareness • Managing Unreasonable Scope Creep",
        question: "During UAT validation, a client stakeholder asks casually over chat: 'Can you also add a brand-new AI chatbot widget to the homepage before Friday's go-live? Just a small addition.' What is your BEST response?",
        options: [
          "Reply 'Sure, no problem!' and pull three all-nighters without consulting your PM.",
          "Politely thank them for the idea, note that new features require formal scope/timeline review before Friday's freeze, and copy your PM/BA to assess feasibility cleanly.",
          "Ignore the chat message so they forget they asked.",
          "Reply 'That's completely impossible and unfair so close to release.'",
        ],
        answerIndex: 1,
        explanation: "Professional change management validates client ideas respectfully while protecting delivery stability via BA/PM scope review.",
        optionBreakdown: [
          { why: "Unplanned scope creep right before go-live risks breaking existing features and setting unsustainable expectations.", whenToUse: "Always loop in PM/Lead before committing new features.", example: "Differentiate minor bug fixes from brand-new features." },
          { why: "Tactful 'yes-and-process': respects the stakeholder while routing effort sizing and go-live impact through the PM.", whenToUse: "Gold-standard response to late feature requests.", example: "'Great idea! Since we enter code freeze Thursday, looping in our PM to evaluate sizing and next-sprint scheduling.'" },
          { why: "Leaving a stakeholder message unanswered creates frustration and escalations.", whenToUse: "Acknowledge promptly even if deferring decision.", example: "Acknowledge within an hour." },
          { why: "Blunt refusal sounds adversarial instead of consulting-oriented.", whenToUse: "Explain trade-offs objectively rather than reacting emotionally.", example: "Offer Phase-2 backlog scheduling instead." },
        ],
      },
      {
        id: "cgb-s3",
        topic: "Situational Awareness • Onboarding a Struggling New Joiner",
        question: "A fresher who joined your project this week is repeatedly stuck setting up local Docker containers and hasn't updated their Jira ticket for 24 hours, slowing your connected module. What is best?",
        options: [
          "Complain to the Manager immediately that the new joiner is incompetent.",
          "Reach out warmly for a 15-minute screen-share to unblock their setup, then suggest updating the README onboarding steps together.",
          "Re-do their entire ticket yourself without telling them.",
          "Send a passive-aggressive email asking why the ticket hasn't moved.",
        ],
        answerIndex: 1,
        explanation: "Collaborative mentoring unblocks delivery faster AND eliminates systemic documentation gaps for future joiners.",
        optionBreakdown: [
          { why: "Premature escalation for a Day-2 setup hurdle hurts team psychological safety.", whenToUse: "Help locally first; escalate only if repeated blockers persist.", example: "Most Week-1 delays are missing env setup notes." },
          { why: "Solves both immediate blockage AND root doc gap through empathy and teamwork.", whenToUse: "Great consulting culture behavior in Capgemini.", example: "'Hey! Setting up Docker took me a while too — want to hop on a quick 15m call to get yours running?'" },
          { why: "Steals learning opportunity and causes duplicate code conflicts.", whenToUse: "Pair rather than silently overwrite teammate tickets.", example: "Guide via screen-share so they build autonomy." },
          { why: "Passive-aggressive messages make new hires anxious and afraid to ask questions.", whenToUse: "Keep check-ins welcoming and solution-focused.", example: "Offer help directly." },
        ],
      },
      {
        id: "cgb-s4",
        topic: "Situational Awareness • Cross-Team Integration Disagreement",
        question: "Your frontend team needs paginated user results, while the backend team insists on returning all 50,000 rows in one API call, saying 'filtering in browser is easier.' Discussion in chat is getting heated. Best step?",
        options: [
          "Keep arguing in the public channel until someone backs down.",
          "Suggest a brief 15-minute joint call with both Tech Leads comparing concrete payload size/latency numbers against SLA targets.",
          "Build the frontend silently expecting pagination anyway so their build fails in QA.",
          "Escalate directly to the VP complaining the backend team is lazy.",
        ],
        answerIndex: 1,
        explanation: "Replacing heated text debates with data-driven short syncs (payload MB, latency SLA, mobile memory) resolves architectural friction professionally.",
        optionBreakdown: [
          { why: "Long text arguments over technical trade-offs escalate misunderstandings quickly.", whenToUse: "Move tense chat debates to a structured quick voice/video call.", example: "Text lacks nuance during technical disagreements." },
          { why: "De-escalates emotion, brings objective latency/payload metrics into focus, and reaches joint sign-off cleanly.", whenToUse: "Best way to settle API contract disputes constructively.", example: "'Let us do a quick 15m sync with payload size benchmarks (50k rows ~14MB vs 20KB paginated) to pick the best option.'" },
          { why: "Intentional API mismatch sabotages integration sprints.", whenToUse: "Agree API schemas explicitly first.", example: "Lock OpenAPI spec jointly." },
          { why: "Calling colleagues lazy to executives destroys credibility.", whenToUse: "Exhaust lead-level alignment first using facts.", example: "Present pros/cons neutrally." },
        ],
      },
      {
        id: "cgb-s5",
        topic: "Situational Awareness • Meeting Punctuality & Pre-Read",
        question: "You realize 20 minutes before a Sprint Planning meeting that you haven't finished estimating the story points for your two assigned backend tickets. What is the most responsible action?",
        options: [
          "Skip the meeting entirely and invent an excuse afterward.",
          "Spend the remaining 20 minutes reviewing acceptance criteria and drafting preliminary estimates + open questions so you contribute constructively.",
          "Stay silent throughout the meeting and pick random story numbers when called.",
          "Ask the Scrum Master to cancel the entire team's planning session.",
        ],
        answerIndex: 1,
        explanation: "Focused last-minute preparation turns a partial gap into a useful contribution with explicit uncertainty flags.",
        optionBreakdown: [
          { why: "Missing planning creates cascading sprint ambiguity and unreliable attendance.", whenToUse: "Always attend and communicate status honestly.", example: "Show up prepared to the best realistic degree." },
          { why: "Uses available 20 minutes constructively and transparently notes remaining assumptions during planning.", whenToUse: "Best attitude under tight prep windows.", example: "'Tentatively a 5 pending external auth endpoint confirmation.'" },
          { why: "Random estimates distort velocity and cause mid-sprint spillover.", whenToUse: "Never guess commitment numbers blindly.", example: "Flag unknowns clearly." },
          { why: "Self-centered to disrupt an entire squad's ceremony over two unestimated tickets.", whenToUse: "Handle your gap quickly rather than stalling everyone.", example: "Finish estimates async if needed." },
        ],
      },
      {
        id: "cgb-s6",
        topic: "Situational Awareness • Handling Ambiguous Negative Feedback",
        question: "During a mid-internship check-in, your mentor says: 'Your code works well, though your written updates could be crisper.' What is the best follow-up?",
        options: [
          "Say 'Okay' and change nothing because your code already compiles.",
          "Thank them for the actionable feedback, ask for a good internal example template, and adopt a crisp 3-bullet status format immediately.",
          "Explain why long paragraphs are actually better than short updates.",
          "Ask HR for a different mentor who focuses only on coding.",
        ],
        answerIndex: 1,
        explanation: "Treating communication feedback seriously—asking for an example bar and implementing it immediately—accelerates growth from junior to trusted consultant.",
        optionBreakdown: [
          { why: "Ignoring soft-skill coaching limits consulting career progression.", whenToUse: "Written clarity counts equally alongside clean code.", example: "Great consultants communicate succinctly." },
          { why: "Demonstrates openness, seeks concrete expectations, and applies improvement immediately.", whenToUse: "Best response to every appraisal or mentor coaching tip.", example: "'Appreciate that! Could you share one Slack status update you consider gold standard so I can match that structure?'" },
          { why: "Arguing against mentor standards misses the real business goal (busy leads skim quickly).", whenToUse: "Optimize writing for the reader's time.", example: "Put BLUF (Bottom Line Up Front)." },
          { why: "Overreacting to helpful career feedback signals low coachability.", whenToUse: "Welcome actionable mentorship early.", example: "Iterate on format next sprint." },
        ],
      },
    ],
    rc: [
      {
        id: "cgb-rc1",
        topic: "Reading Comprehension • Purpose & Main Idea",
        passage:
          "Software maintenance accounts for nearly 70% of total application lifecycle expenditure, yet freshman curricula devote almost all project time to greenfield coding. Greenfield projects start with blank files and zero legacy users, whereas enterprise consulting routinely inherits decade-old billing modules lacking unit tests. Consequently, top engineering teams assess candidates not only on writing fresh algorithms quickly, but also on debugging unfamiliar codebases cleanly, authoring clear regression tests, and documenting safe incremental refactors.",
        question: "What contrast does the author highlight between university projects and enterprise software consulting?",
        options: [
          "University projects run faster servers than enterprise systems",
          "University projects mostly start from scratch, whereas consulting often maintains complex legacy modules lacking tests",
          "Enterprise consulting avoids debugging and automated testing entirely",
          "Greenfield projects cost 70% of total lifecycle budget",
        ],
        answerIndex: 1,
        explanation: "The passage contrasts 'greenfield coding (blank files, zero legacy users)' in college with maintaining 'decade-old billing modules lacking unit tests' in enterprise consulting.",
        optionBreakdown: [
          { why: "Server hardware speed is never compared.", whenToUse: "Discard comparisons invented outside the text.", example: "Focus on greenfield vs legacy." },
          { why: "Exact contrast presented across sentences 1–2.", whenToUse: "Signal words like 'whereas' cleanly separate the two halves of the contrast.", example: "'blank files... whereas decade-old modules'." },
          { why: "Opposite statement: enterprise consulting emphasizes debugging and regression tests heavily.", whenToUse: "Check final sentence for true consulting priorities.", example: "'debugging unfamiliar codebases cleanly'." },
          { why: "70% refers to software MAINTENANCE, not initial greenfield construction.", whenToUse: "Match numbers precisely to their noun subjects.", example: "Maintenance = 70%." },
        ],
      },
      {
        id: "cgb-rc2",
        topic: "Reading Comprehension • Vocabulary in Context",
        passage:
          "Software maintenance accounts for nearly 70% of total application lifecycle expenditure, yet freshman curricula devote almost all project time to greenfield coding. Greenfield projects start with blank files and zero legacy users, whereas enterprise consulting routinely inherits decade-old billing modules lacking unit tests. Consequently, top engineering teams assess candidates not only on writing fresh algorithms quickly, but also on debugging unfamiliar codebases cleanly, authoring clear regression tests, and documenting safe incremental refactors.",
        question: "What does the phrase 'greenfield coding' signify in the context of the passage?",
        options: [
          "Building brand-new software from scratch with no pre-existing codebase",
          "Developing agricultural environmental monitoring apps",
          "Optimizing legacy billing ledgers for energy savings",
          "Deleting unit tests to speed up compilation",
        ],
        answerIndex: 0,
        explanation: "The text immediately defines greenfield projects as starting 'with blank files and zero legacy users'.",
        optionBreakdown: [
          { why: "Matches exact context clues ('blank files and zero legacy users').", whenToUse: "Always inspect the sentence immediately following an unfamiliar idiom/jargon term.", example: "'Greenfield' = fresh blank slate." },
          { why: "Literal trap misreading 'green' and 'field' instead of software engineering terminology.", whenToUse: "Avoid literal word-part guessing when context defines it clearly.", example: "Read defining clues around technical terms." },
          { why: "Describes legacy refactoring, the exact opposite of greenfield.", whenToUse: "Separate contrasts separated by 'whereas'.", example: "Legacy = brownfield; New = greenfield." },
          { why: "Contradicts passage emphasis on authoring regression tests.", whenToUse: "Reject options contradicting main thesis.", example: "Tests protect refactors." },
        ],
      },
      {
        id: "cgb-rc3",
        topic: "Reading Comprehension • Logical Consequence",
        passage:
          "Software maintenance accounts for nearly 70% of total application lifecycle expenditure, yet freshman curricula devote almost all project time to greenfield coding. Greenfield projects start with blank files and zero legacy users, whereas enterprise consulting routinely inherits decade-old billing modules lacking unit tests. Consequently, top engineering teams assess candidates not only on writing fresh algorithms quickly, but also on debugging unfamiliar codebases cleanly, authoring clear regression tests, and documenting safe incremental refactors.",
        question: "Why do hiring assessments evaluate debugging alongside fresh coding challenges according to the text?",
        options: [
          "Because companies want to punish candidates who use modern languages",
          "Because real consulting work heavily involves modifying unfamiliar, untested legacy systems safely",
          "Because regression tests replace the need to understand codebases",
          "Because greenfield algorithms never require debugging",
        ],
        answerIndex: 1,
        explanation: "'Consequently' links inheriting untested legacy modules directly to evaluating debugging, regression testing, and safe incremental refactoring.",
        optionBreakdown: [
          { why: "Absurd motive unsupported by objective text.", whenToUse: "Reject hostile/extreme tone distractors.", example: "Technical passages stay pragmatic." },
          { why: "Direct cause-and-effect chain signaled by 'Consequently'.", whenToUse: "Trace cause words ('Consequently / Therefore / Thus') back to sentence 2.", example: "Legacy maintenance -> debugging skills needed." },
          { why: "Tests complement understanding; authors don't say tests replace understanding.", whenToUse: "Watch 'replace' exaggerations.", example: "Wait for explicit substitution evidence." },
          { why: "Unmentioned and technically false.", whenToUse: "Avoid extreme 'never' options.", example: "All code benefits from debugging." },
        ],
      },
      {
        id: "cgb-rc4",
        topic: "Reading Comprehension • Tone & Implication",
        passage:
          "Software maintenance accounts for nearly 70% of total application lifecycle expenditure, yet freshman curricula devote almost all project time to greenfield coding. Greenfield projects start with blank files and zero legacy users, whereas enterprise consulting routinely inherits decade-old billing modules lacking unit tests. Consequently, top engineering teams assess candidates not only on writing fresh algorithms quickly, but also on debugging unfamiliar codebases cleanly, authoring clear regression tests, and documenting safe incremental refactors.",
        question: "Which statement best captures the author's overall tone?",
        options: [
          "Sarcastic and dismissive toward computer science students",
          "Analytical and pragmatic, highlighting an industry-academia skill gap",
          "Overly optimistic that software costs will drop to zero",
          "Hostile toward automated unit testing",
        ],
        answerIndex: 1,
        explanation: "Using cost data (70%), neutral comparison ('whereas'), and hiring logic ('Consequently'), the author pragmatically explains why maintenance skills matter.",
        optionBreakdown: [
          { why: "Critiques curriculum balance, never mocks students.", whenToUse: "Distinguish structural critique from personal sarcasm.", example: "Zero mocking adjectives present." },
          { why: "Balanced, evidence-based explanation of curriculum vs consulting reality.", whenToUse: "Tone questions in corporate RC favor 'analytical / objective / pragmatic'.", example: "Check metrics + 'Consequently' reasoning." },
          { why: "Zero cost-elimination claim exists.", whenToUse: "Reject ungrounded optimism.", example: "70% cost figure emphasizes reality." },
          { why: "Author explicitly endorses regression testing.", whenToUse: "Matches wrong polarity.", example: "Promotes safe tests." },
        ],
      },
    ],
    listening: [
      {
        id: "cgb-l1",
        speaker: "QA Lead (Sanjay Kulkarni)",
        title: "Clip 1 • Release Candidate Sign-off Call",
        replayLimit: 2,
        audioScript:
          "Hi everyone, Sanjay from QA here. Regression suite 2.4 passed 118 out of 120 test cases this morning. The two remaining failures happen only on Safari mobile viewports when users upload profile photos larger than 5 megabytes. Since Android and desktop Chrome are completely green, we recommend shipping v2.4 today and capping mobile upload size temporarily at 5 MB until Tuesday's patch.",
        question: "Under QA's recommendation, how will v2.4 launch safely today without breaking Safari mobile users?",
        options: [
          "Delay the entire v2.4 release until next quarter",
          "Temporarily cap mobile upload size at 5 MB while shipping today, then patch Tuesday",
          "Disable desktop Chrome and Android uploads too",
          "Ignore the two failing test cases without any limit",
        ],
        answerIndex: 1,
        explanation: "Sanjay proposes shipping today with a temporary 5 MB mobile upload cap so the bug cannot trigger until Tuesday's fix.",
        optionBreakdown: [
          { why: "They explicitly recommend shipping TODAY, not delaying next quarter.", whenToUse: "Listen for temporal anchor words ('today', 'until Tuesday').", example: "Ship today + cap 5MB + fix Tuesday." },
          { why: "Exact mitigation plan stated by Sanjay.", whenToUse: "Note conditional action + exact threshold ('5 MB').", example: "Mitigation protects Safari immediately." },
          { why: "Chrome and Android are completely green; no disablement needed.", whenToUse: "Separate unaffected platforms from affected ones.", example: "Chrome/Android = green." },
          { why: "They didn't ignore it — they put an explicit 5 MB cap guard.", whenToUse: "Watch difference between 'work around safely' and 'ignore'.", example: "Capping prevents crashes." },
        ],
      },
      {
        id: "cgb-l2",
        speaker: "IT Service Desk (Hannah)",
        title: "Clip 2 • VPN Token Migration Notice",
        replayLimit: 2,
        audioScript:
          "Attention remote engineering associates: our legacy VPN gateway retires this Sunday at midnight IST. Starting Monday morning, remote login requires installing the ZeroTrust Authenticator app on your registered phone. Please note that SMS OTP codes will stop working on Monday, so activate push approvals before logging off Friday evening.",
        question: "What stops working once the legacy VPN retires this Sunday at midnight?",
        options: [
          "Company email accounts on desktop",
          "SMS OTP login codes",
          "ZeroTrust Authenticator push approvals",
          "All internal databases on weekends",
        ],
        answerIndex: 1,
        explanation: "Hannah specifically warns: 'SMS OTP codes will stop working on Monday, so activate push approvals before logging off Friday evening.'",
        optionBreakdown: [
          { why: "Email accounts aren't retiring — only legacy VPN and SMS OTP authentication.", whenToUse: "Note exact system nouns.", example: "VPN + SMS OTP change." },
          { why: "Directly stated warning in the clip.", whenToUse: "Listen for negative future markers ('will stop working').", example: "Note: 'No SMS OTP Monday!'." },
          { why: "Push approvals are the NEW required method replacing SMS OTP, not the retired feature!", whenToUse: "Track Old -> New replacement pairs carefully.", example: "Old: SMS OTP -> New: Push App." },
          { why: "Maintenance is Sunday midnight; full DB shutdown isn't stated.", whenToUse: "Don't broaden a targeted auth change to 'all DBs'.", example: "Scope = remote VPN login." },
        ],
      },
      {
        id: "cgb-l3",
        speaker: "Client Workshop Scheduler (Elena)",
        title: "Clip 3 • Client Interview Logistics",
        replayLimit: 2,
        audioScript:
          "Hi team, Elena here confirming Thursday's discovery workshop with our Frankfurt logistics client. We originally booked Conference Room B, however three client directors are joining remotely via Teams instead of flying in. Therefore, we've switched the session to fully virtual mode starting at 1:30 PM IST—which is 10:00 AM Central European Time—and cancelled the catering order.",
        question: "Why was Conference Room B catering cancelled for Thursday's workshop?",
        options: [
          "The Frankfurt client cancelled the entire project",
          "The workshop switched to a fully virtual Teams session after three directors joined remotely",
          "Elena double-booked the wrong month",
          "The session was moved to 10:00 AM IST",
        ],
        answerIndex: 1,
        explanation: "Because client directors joined remotely, the meeting converted from physical Room B to a virtual Teams workshop at 1:30 PM IST (10 AM CET).",
        optionBreakdown: [
          { why: "The workshop is still happening Thursday — only its format changed to virtual.", whenToUse: "Notice what was cancelled: 'catering order / Room B', not the workshop.", example: "Event continues virtually." },
          { why: "Matches exact cause-effect stated across sentences 2 and 3.", whenToUse: "Spot timezone pairs too: 1:30 PM IST = 10:00 AM CET!", example: "Virtual Teams session -> no room catering needed." },
          { why: "Zero booking mistake mentioned.", whenToUse: "Don't hallucinate errors not mentioned.", example: "Reason was travel change." },
          { why: "Timezone trap: 10:00 AM is Central European Time (Frankfurt), which equals 1:30 PM IST!", whenToUse: "Always pair time with timezone abbreviation.", example: "1:30 PM IST = 10 AM CET." },
        ],
      },
      {
        id: "cgb-l4",
        speaker: "Architecture Review Lead (Karthik)",
        title: "Clip 4 • Microservice Split Discussion",
        replayLimit: 2,
        audioScript:
          "Before splitting our Order Service into five microservices, let's check team topology. We currently have only six backend developers maintaining both Billing and Orders. Splitting into five separate repos right now would multiply CI pipelines, deployments, and cross-service debugging latency. Instead, let's keep a clean modular monolith this quarter and extract only Notification Workers first because email spikes shouldn't slow down checkout.",
        question: "Why does Karthik advise against splitting into five microservices this quarter?",
        options: [
          "Because microservices never work in enterprise cloud",
          "Because with only six backend developers, five repos would overload CI, deployments, and debugging",
          "Because Notification Workers depend on manual emails",
          "Because five repos eliminate checkout latency automatically",
        ],
        answerIndex: 1,
        explanation: "Karthik cites small team size (6 devs) causing deployment/CI/debugging overhead, proposing extracting only Notification Workers first.",
        optionBreakdown: [
          { why: "He selectively supports extracting Notification Workers — not rejecting microservices forever.", whenToUse: "Avoid extreme 'never' options when speakers propose phased choices.", example: "Modular monolith now -> selective split later." },
          { why: "Directly reflects his team-size and operational complexity argument.", whenToUse: "Write '6 devs vs 5 repos -> too much CI/debug overhead'.", example: "Pragmatic Conway's Law insight." },
          { why: "Notification Workers are the ONE piece he DOES want to split to isolate email traffic!", whenToUse: "Distinguish what stays together vs what gets extracted.", example: "Extract Notification Workers -> protect checkout." },
          { why: "Opposite: five repos would INCREASE cross-service debugging latency.", whenToUse: "Verify causality direction carefully.", example: "More services -> harder debugging." },
        ],
      },
    ],
    writing: [
      {
        id: "cgb-w1",
        title: "Task 1 • Rescheduling a Client Sprint Review Email",
        prompt:
          "Write an email to your client stakeholder (Mr. Daniel Brooks) informing him that Friday's 11:00 AM Sprint Review needs to move to 3:30 PM on the same day due to an overlapping production security audit. Confirm the agenda remains unchanged and invite alternate times if needed.",
        minWords: 65,
        maxWords: 150,
        requiredElements: [
          { label: "Clear Subject Line ('Subject:')", pattern: "subject\\s*:" },
          { label: "Formal Salutation ('Dear Daniel' / 'Hello Daniel')", pattern: "(dear|hello|hi)\\s+[a-z]" },
          { label: "Gives Exact Old -> New Time + Clear Reason", pattern: "(11|3:30|15:30|reschedul|audit|sprint review)" },
          { label: "Reassures Agenda / Invites Confirmation", pattern: "(agenda|confirm|calendar|work|convenient|slot)" },
          { label: "Professional Sign-off", pattern: "(regards|sincerely|thanks|best,)" },
        ],
        modelEmail: `Subject: Reschedule Request: Friday Sprint Review Moved to 3:30 PM IST

Dear Daniel,

I hope this email finds you well. Due to a mandatory enterprise security audit scheduled on Friday morning, we need to reschedule our weekly Sprint Review from 11:00 AM IST to 3:30 PM IST on the same day.

The full demo agenda—covering the new billing filters and performance dashboard—remains unchanged, and no sprint deliverables are affected. Apologies for any inconvenience caused by this adjustment.

Could you please let me know if 3:30 PM IST works for your team, or suggest an alternative window if needed? Once confirmed, I will send out the updated calendar invitation right away.

Best regards,
Kavya Iyer
Project Coordinator`,
      },
      {
        id: "cgb-w2",
        title: "Task 2 • Planned Leave Request & Clean Task Handover",
        prompt:
          "Draft an email to your Manager (Ms. Sneha Rao) requesting 2 days of planned leave next Thursday and Friday to attend a family ceremony. Clearly name your backup teammate, summarize current ticket handover status, and confirm emergency reachability.",
        minWords: 65,
        maxWords: 150,
        requiredElements: [
          { label: "Clear Subject Line ('Subject:')", pattern: "subject\\s*:" },
          { label: "Formal Salutation", pattern: "(dear|hello|hi)\\s+[a-z]" },
          { label: "States Leave Dates & Reason Briefly", pattern: "(leave|thursday|friday|two days|2 days)" },
          { label: "Details Handover Backup & Ticket Readiness", pattern: "(handover|handed over|backup|cover|complete|ticket|status)" },
          { label: "Professional Sign-off", pattern: "(regards|sincerely|thanks|best,)" },
        ],
        modelEmail: `Subject: Planned Leave Request: Next Thursday & Friday (With Handover)

Dear Sneha,

I am writing to request two days of planned leave next Thursday and Friday to attend a close family ceremony out of town.

Before logging off on Wednesday evening, I will complete unit testing on ticket ENG-412 and deploy the staging branch for QA review. I have also walked Amit Verma through all open release notes and environment configs, and he has kindly agreed to cover any urgent queries or client calls in my absence.

I will check phone messages for critical escalations if needed. Kindly approve my request on the HR portal at your convenience.

Warm regards,
Kavya Iyer
Software Engineer`,
      },
    ],
    spoken: [
      {
        id: "cgb-sp1",
        title: "Spoken Prompt 1 • Resolving a Technical Disagreement Constructively",
        prepSeconds: 45,
        speakSeconds: 90,
        minWords: 100,
        prompt:
          "Describe a situation where you and a teammate disagreed on how to implement a project feature or solve a problem. How did you resolve the disagreement while keeping teamwork positive?",
        tipChecklist: [
          "Situation (20 words): Introduce the project and exact technical choice in dispute.",
          "Listening & Evidence (45 words): Explain how you heard their perspective and compared metrics.",
          "Joint Decision (25 words): Describe the compromise or objective benchmark that aligned both sides.",
          "Takeaway (20 words): Highlight how evidence over ego strengthened delivery.",
        ],
        modelScript:
          "During our third-year web application hackathon, my teammate and I strongly disagreed on database design for our real-time notification module. I wanted a relational PostgreSQL schema with strict foreign keys to guarantee billing integrity, while my partner preferred MongoDB because nested JSON documents felt faster to iterate during a twenty-four-hour sprint. Rather than debating opinions endlessly in chat, I suggested sitting down for fifteen minutes to list concrete query patterns side by side. When we mapped user profiles against audit logs, we realized relational transactions protected financial records safely while a separate lightweight JSON column handled flexible notification payloads without extra tables. Both of us felt genuinely heard, and we merged the schema well before midnight. That experience taught me that grounding disagreements in concrete requirements turns friction into stronger hybrid architecture.",
      },
      {
        id: "cgb-sp2",
        title: "Spoken Prompt 2 • Why Cloud & Clear Documentation Drive Team Speed",
        prepSeconds: 45,
        speakSeconds: 90,
        minWords: 100,
        prompt:
          "Why is clear documentation just as critical as clean code when working in large distributed software teams like Capgemini?",
        tipChecklist: [
          "Opening Claim (20 words): Code tells machines what to do; documentation tells humans why.",
          "Distributed Reality (45 words): Explain timezone handoffs, onboarding freshers, and API consumers.",
          "Concrete Failure Example (30 words): What breaks when an endpoint lacks examples or edge cases.",
          "Closing Summary (20 words): Short living docs multiply team velocity across sprints.",
        ],
        modelScript:
          "In distributed consulting teams operating across cities and time zones, clean documentation is every bit as vital as clean source code. While source code instructs the compiler what steps to execute today, concise documentation explains business intent, design trade-offs, and safe assumptions to teammates joining six months later. Consider a developer in Mumbai handing over an authentication API to a QA engineer in Paris: without clear sample payloads, error codes, and setup commands in the README, hours are lost waiting across time-zone overlaps for basic clarifications. Writing crisp docstrings, updating runbooks alongside pull requests, and keeping API examples realistic prevents repeated onboarding bottlenecks and reduces production deployment mistakes. Ultimately, engineers who document clearly multiply the productivity of everyone around them rather than locking knowledge inside one person's head.",
      },
    ],
  },
  {
    id: "CG-COMM-28Q-SET3",
    label: "Set C • 2025–2026 Client & Live Mock",
    subtitle: "6 Sections · 28 Fresh Questions · 60 Minutes • Complete Verbal, SAR, RC, Listening, Email Writing & Spoken",
    year: "2025-2026",
    verbal: [
      {
        id: "cgc-v1",
        topic: "Error Spotting • Dangling Modifier",
        question: "Identify the sentence that corrects the dangling modifier without changing meaning:\n\"Having audited the staging telemetry logs, the memory leak was isolated before release.\"",
        options: [
          "Having audited the staging telemetry logs, the memory leak was isolated before release.",
          "Having audited the staging telemetry logs, the SRE team isolated the memory leak before release.",
          "After auditing the staging telemetry logs, the memory leak had been isolated prior to release.",
          "The memory leak, having audited the staging telemetry logs, was isolated before release.",
        ],
        answerIndex: 1,
        explanation: "The introductory participial phrase 'Having audited the staging telemetry logs' MUST be immediately followed by the human agent who performed the auditing ('the SRE team'), not 'the memory leak'.",
        optionBreakdown: [
          { why: "Original dangling modifier implies the memory leak itself audited the telemetry logs.", whenToUse: "Never place a passive nonhuman object right after an active 'Having done X' modifier.", example: "Bad: Walking into the room, the whiteboard caught my eye." },
          { why: "Places 'the SRE team' (the true doer of 'having audited') right after the comma in crisp active voice.", whenToUse: "Always put the agent performing the opening participle action as the main clause subject.", example: "Having verified the checksum, the engineer deployed the artifact." },
          { why: "Still leaves 'the memory leak' as the implied subject of 'auditing'.", whenToUse: "Wrong whenever an inanimate noun sits immediately after 'After + -ing'.", example: "Use passive 'After being audited' or name the person." },
          { why: "Makes the sentence absurd by asserting the memory leak performed the audit.", whenToUse: "Never attach 'having audited' directly to an artifact or bug.", example: "Incorrect subject-participle pairing." },
        ],
      },
      {
        id: "cgc-v2",
        topic: "Sentence Correction • Comparative Idiom",
        question: "Choose the most accurate replacement for the underlined phrase:\n\"Our automated regression suite executes faster than any testing tool used by the legacy vendor.\"",
        options: [
          "faster than any testing tool",
          "more faster than any other testing tool",
          "faster than any other testing tool",
          "so fast as any testing tool",
        ],
        answerIndex: 2,
        explanation: "When comparing one item against other members within the same category ('testing tools'), include 'other' ('any other testing tool') so the suite isn't illogically compared against itself.",
        optionBreakdown: [
          { why: "If the automated regression suite IS a testing tool, omitting 'other' implies it executes faster than itself.", whenToUse: "Omit 'other' only when comparing items across completely disjoint categories (e.g., faster than any manual spreadsheet).", example: "Python is simpler than any assembly language." },
          { why: "Double comparative ('more faster') is strictly ungrammatical in standard English.", whenToUse: "Use '-er' for short adjectives ('faster') OR 'more' for multi-syllable adjectives ('more reliable'), never both.", example: "This query runs faster, not more faster." },
          { why: "Correctly uses comparative 'faster' plus 'any other' to exclude the suite itself from the comparison group.", whenToUse: "Use 'any other + singular noun' whenever an item is compared to peers in the same class.", example: "This node is cleaner than any other node in the cluster." },
          { why: "Incorrectly replaces 'than' comparison with 'so ... as' without a negative verb ('not so fast as').", whenToUse: "Reserve 'so/as ... as' for equality comparisons, never unnegated inequalities.", example: "The legacy script is not as fast as the new worker." },
        ],
      },
      {
        id: "cgc-v3",
        topic: "Grammar • Inversion & Correlatives",
        question: "Complete the sentence idiomatically:\n\"Scarcely had the migration script completed _______ the monitoring dashboard turned green.\"",
        options: [
          "than",
          "when",
          "then",
          "until",
        ],
        answerIndex: 1,
        explanation: "Fixed correlative rule: 'Scarcely / Hardly ... when', whereas 'No sooner ... than'.",
        optionBreakdown: [
          { why: "'than' pairs ONLY with 'No sooner' (comparative '-er' -> 'than').", whenToUse: "Use 'No sooner had X happened than Y occurred.'", example: "No sooner had we merged than CI started." },
          { why: "Exact correlative partner for 'Scarcely had ...' and 'Hardly had ...' indicating immediate sequence.", whenToUse: "Pair 'Scarcely had [past participle]' or 'Hardly had [past participle]' with 'when'.", example: "Hardly had the alert fired when on-call acknowledged it." },
          { why: "'then' is a time adverb, not a correlative conjunction after 'Scarcely'.", whenToUse: "Use 'then' between sequential clauses like 'First build, then deploy.'", example: "Wait for green checks, then merge." },
          { why: "'until' implies waiting through a continuous gap, conflicting with 'Scarcely had' immediacy.", whenToUse: "Use 'until' after negative continuity verbs ('didn't stabilize until').", example: "We waited until tests finished." },
        ],
      },
      {
        id: "cgc-v4",
        topic: "Vocabulary • Precise Context Fit",
        question: "Select the word that best fits the sentence:\n\"Because every database query is logged immutably, auditors can verify financial ledger entries without _______ ambiguity.\"",
        options: [
          "residual",
          "redundant",
          "reticent",
          "reclusive",
        ],
        answerIndex: 0,
        explanation: "'Residual ambiguity' means lingering or remaining doubt left over after verification controls have run.",
        optionBreakdown: [
          { why: "Means remaining or left over after mitigation — standard risk and engineering collocation with 'ambiguity' or 'risk'.", whenToUse: "Use for tiny leftover error, risk, or ambiguity after controls apply.", example: "TLS 1.3 eliminates residual downgrade exposure." },
          { why: "Means unnecessary repetition or backup duplication, which weakens 'ambiguity' here.", whenToUse: "Use for repeated wording or spare failover hardware.", example: "Remove redundant parameters from the API spec." },
          { why: "Refers to people who are reluctant to speak openly, never abstract ambiguity.", whenToUse: "Describe a shy speaker, not telemetry ambiguity.", example: "A reticent interviewee needs gentle follow-up cues." },
          { why: "Describes someone seeking solitude away from society.", whenToUse: "Applies only to isolated people/lifestyles.", example: "A reclusive researcher working offline." },
        ],
      },
      {
        id: "cgc-v5",
        topic: "Grammar • Gerund Possessive Case",
        question: "Choose the formally preferred corporate sentence:",
        options: [
          "The client appreciated him sharing the benchmark report early.",
          "The client appreciated his sharing the benchmark report early.",
          "The client appreciated he sharing the benchmark report early.",
          "The client appreciated him to share the benchmark report early.",
        ],
        answerIndex: 1,
        explanation: "In formal business grammar exams (CoCubes / Superset), a gerund ('sharing') acting as the object of 'appreciated' takes a possessive determiner ('his', 'my', 'their'), NOT 'him'.",
        optionBreakdown: [
          { why: "Colloquial object pronoun 'him' treats 'sharing' like a participle modifying the person rather than appreciating the act of sharing.", whenToUse: "Avoid in formal placement grammar tests when the action itself is appreciated.", example: "Informal speech vs formal written exam standard." },
          { why: "Uses possessive pronoun 'his' before the gerund 'sharing', making the action ('his sharing') the clean grammatical object.", whenToUse: "Pair 'my / his / her / our / their' with '-ing' gerunds in formal writing.", example: "We value your completing the audit ahead of schedule." },
          { why: "Nominative 'he' cannot stand immediately before a gerund object.", whenToUse: "Subject pronoun 'he' belongs only as subject of a finite verb.", example: "He shared the report early." },
          { why: "'appreciate' does not take the pattern 'someone to share'.", whenToUse: "Use infinitive phrases with verbs like 'asked him to share', never 'appreciated'.", example: "We asked him to share the benchmark." },
        ],
      },
      {
        id: "cgc-v6",
        topic: "Conciseness • Removing Redundancy",
        question: "Which sentence removes redundancy cleanly while retaining full business meaning?",
        options: [
          "Please repeat back again the exact same deployment checklist to every new intern.",
          "In the final outcome at the end, the committee reached a consensus of opinion.",
          "Please share the verified deployment checklist with every incoming intern.",
          "Both teams collaborated together in unison on the mutual joint proposal.",
        ],
        answerIndex: 2,
        explanation: "'Repeat back again', 'exact same', 'final outcome at the end', 'consensus of opinion', and 'collaborated together in unison' are classic tautologies tested in corporate communication rounds.",
        optionBreakdown: [
          { why: "Redundant stack: 'repeat' already includes 'again', and 'exact same' is wordy.", whenToUse: "Never write 'repeat again' or 'revert back'.", example: "Please repeat the checklist step." },
          { why: "Double redundancy: outcomes are final and 'consensus' already means shared opinion.", whenToUse: "Write 'Ultimately, the committee reached consensus.'", example: "They reached consensus after testing." },
          { why: "Zero bloat: active verb ('share'), clear noun phrase ('verified deployment checklist'), crisp audience.", whenToUse: "Always pick the concise, active option free of pleonasms.", example: "Share the updated runbook with the team." },
          { why: "Four-way redundancy ('collaborated' + 'together' + 'unison' + 'mutual joint').", whenToUse: "'Collaborated on the joint proposal' already covers all meaning cleanly.", example: "Engineering and QA collaborated cleanly." },
        ],
      },
      {
        id: "cgc-v7",
        topic: "Prepositions & Fixed Phrases",
        question: "Select the grammatically sound sentence:",
        options: [
          "Our cloud deployment strictly complies to all GDPR encryption standards.",
          "Our cloud deployment strictly complies with all GDPR encryption standards.",
          "Our cloud deployment strictly complies for all GDPR encryption standards.",
          "Our cloud deployment strictly complies over all GDPR encryption standards.",
        ],
        answerIndex: 1,
        explanation: "The verb 'comply' ALWAYS takes the preposition 'with' ('comply with rules/standards'), never 'to'. (Notice the noun 'compliance' also pairs with 'with', whereas 'adhere' pairs with 'to'.)",
        optionBreakdown: [
          { why: "Common Indian-English distractor: confuses 'adhere to' with 'comply to'.", whenToUse: "Use 'to' after 'adhere' or 'conform', NEVER after 'comply'.", example: "Adhere to policy / conform to schema." },
          { why: "Standard idiomatic pair: 'comply with' standards, laws, or requests.", whenToUse: "Use 'with' whenever the verb is 'comply' or noun is 'compliance'.", example: "All nodes comply with zero-trust rules." },
          { why: "'comply for' is unidiomatic in technical and legal prose.", whenToUse: "Do not follow 'comply' with 'for'.", example: "Invalid collocation." },
          { why: "'comply over' conveys no standard relationship.", whenToUse: "Avoid pairing 'comply' with spatial prepositions.", example: "Invalid collocation." },
        ],
      },
      {
        id: "cgc-v8",
        topic: "Voice & Agreement • Collective Nouns",
        question: "Choose the sentence where pronoun and verb agree cleanly in formal American/global business English:\n\"The security committee _______ finalized _______ quarterly password policy.\"",
        options: [
          "have / their",
          "has / its",
          "has / their",
          "are / its",
        ],
        answerIndex: 1,
        explanation: "When a collective noun ('the security committee') acts as a single unified body issuing one policy, use singular verb ('has') + singular pronoun ('its').",
        optionBreakdown: [
          { why: "Plural 'have / their' implies individual committee members acted separately, conflicting with issuing ONE unified quarterly policy.", whenToUse: "Use plural only if members explicitly disagree or act individually (usually rewritten as 'committee members have').", example: "The committee members have submitted their separate reviews." },
          { why: "Clean singular collective agreement: 'has' + 'its' matches unified action cleanly.", whenToUse: "Default choice on placement grammar tests for 'team / jury / committee / board' acting as one entity.", example: "The engineering board has published its roadmap." },
          { why: "Mismatches singular verb ('has') with plural pronoun ('their') inside the same clause.", whenToUse: "Never mix singular verb + plural possessive for the exact same subject.", example: "Bad: The company has released their earnings." },
          { why: "Plural verb 'are' clashes with 'finalized' past participle without passive sense and pairs incoherently with singular 'its'.", whenToUse: "Do not mix plural auxiliary with singular pronoun.", example: "Invalid agreement." },
        ],
      },
      {
        id: "cgc-v9",
        topic: "Sentence Ordering • Para-Jumble Logic",
        question: "Arrange the 4 sentences into a coherent technical update:\nP: Consequently, customer checkouts failed intermittently during peak traffic.\nQ: Before Friday's sale, our team scaled checkout replicas from two to six pods.\nR: However, the shared Redis session store still sat behind a single uncached endpoint.\nS: Adding read-through replicas later resolved the timeout completely.",
        options: [
          "Q - R - P - S",
          "P - Q - R - S",
          "Q - P - R - S",
          "R - Q - P - S",
        ],
        answerIndex: 0,
        explanation: "Q introduces the initial scaling action -> R introduces the hidden bottleneck ('However, Redis still sat behind a single endpoint') -> P explains the consequence ('Consequently, checkouts failed') -> S concludes with the fix ('resolved the timeout').",
        optionBreakdown: [
          { why: "Follows exact chronological cause-bottleneck-impact-resolution arc (Action Q -> Contrast R -> Effect P -> Resolution S).", whenToUse: "Look for contrast connectors ('However') after baseline setup and causal links ('Consequently') after the flaw.", example: "Action -> Hidden flaw -> Symptom -> Fix." },
          { why: "Starts abruptly with 'Consequently' before any cause is introduced.", whenToUse: "Never open a paragraph with 'Consequently' or 'Therefore'.", example: "Illogical opening." },
          { why: "Jumps from scaling pods (Q) directly to failures (P) without naming the bottleneck (R) that explains 'Consequently'.", whenToUse: "Check that 'However' explains WHY scaling didn't suffice before 'Consequently' states failure.", example: "Missing middle link." },
          { why: "Opens with 'However' — a contrast word requiring a prior statement to contrast against.", whenToUse: "Hold contrast markers ('However / Yet') until a baseline action exists.", example: "Cannot start with 'However'." },
        ],
      },
      {
        id: "cgc-v10",
        topic: "Subjunctive Mood • Formal Policy",
        question: "Choose the sentence that correctly applies the mandative subjunctive mood:",
        options: [
          "The compliance lead insisted that every production change is peer-reviewed prior to merge.",
          "The compliance lead insisted that every production change be peer-reviewed prior to merge.",
          "The compliance lead insisted that every production change was being peer-reviewed prior to merge.",
          "The compliance lead insisted that every production change to be peer-reviewed prior to merge.",
        ],
        answerIndex: 1,
        explanation: "Verbs/adjectives of command or recommendation ('insist that', 'recommend that', 'essential that') trigger the base subjunctive verb ('be', not 'is' or 'was').",
        optionBreakdown: [
          { why: "'is' uses indicative mood instead of formal subjunctive 'be' after 'insisted that'.", whenToUse: "Standard US/corporate tests prefer base subjunctive after 'insist/require/mandate that'.", example: "Policy requires that keys be rotated." },
          { why: "Uses exact base-form passive subjunctive ('be peer-reviewed') after 'insisted that ...'.", whenToUse: "After 'insist/suggest/recommend/crucial + that + subject', always use bare infinitive ('be', 'submit', 'verify').", example: "The lead requested that the developer stay on call." },
          { why: "Past progressive violates mandative policy framing and breaks subjunctive rule.", whenToUse: "Reserve 'was being' for past continuous factual reporting without 'insist'.", example: "The patch was being tested." },
          { why: "Ungrammatical blend adding 'to' before 'be' inside a 'that' finite clause.", whenToUse: "Never put 'that [subject] to be' — either use 'that [subject] be' or 'for [subject] to be'.", example: "Bad: insisted that he to be present." },
        ],
      },
    ],
    sar: [
      {
        id: "cgc-sar1",
        topic: "SAR • Friday Production Hotfix Pressure",
        question: "At 6:15 PM Friday, a client manager urges you to push an untested one-line configuration hotfix directly into production without waiting for the 20-minute automated regression suite. What is your best response?",
        options: [
          "Push the change silently so the manager sees fast responsiveness before the weekend.",
          "Acknowledge the urgency, explain that a 20-minute automated sanity suite prevents a wider weekend outage, trigger the pipeline immediately, and commit to sharing status right after checks pass.",
          "Refuse bluntly over Slack and state policy forbids Friday deployments altogether.",
          "Deploy it only if a peer verbally agrees in DM without logging a ticket.",
        ],
        answerIndex: 1,
        explanation: "Optimal SAR behavior combines customer empathy/speed ('trigger pipeline right now') with non-negotiable engineering safety governance and clear ETA commitment.",
        optionBreakdown: [
          { why: "Bypassing automated checks risks severe production breakage and breaks audit compliance.", whenToUse: "Never skip validation checks silently under schedule pressure.", example: "A 1-line typo once crashed payment webhooks." },
          { why: "Respects client urgency while keeping objective guardrails intact and committing to a concrete 20-minute timeline.", whenToUse: "Always pair safety guardrails with immediate constructive action and clear communication.", example: "Triggering CI now; will update you at 6:35 PM." },
          { why: "Blunt refusal without offering a fast path forward comes across as unhelpful and defensive.", whenToUse: "Always pair 'no/wait' with 'here is the fastest safe path'.", example: "Offer exact timeline rather than flat refusal." },
          { why: "Verbal DM shortcuts still lack regression verification and violate audit traceability.", whenToUse: "Never trade automated test coverage for informal peer DMs.", example: "Always run documented pipeline gates." },
        ],
      },
      {
        id: "cgc-sar2",
        topic: "SAR • Credit Sharing & Standup Integrity",
        question: "During a client demo, a teammate presents an optimization script you largely debugged overnight as 'something I built over the weekend' without mentioning your contribution. How do you react?",
        options: [
          "Interrupt mid-demo to demand credit in front of the client.",
          "Stay professional during the client call, add concise technical value if asked, and speak privately with your teammate afterward—sharing commit history calmly with your lead only if a pattern persists.",
          "Say nothing to anyone, stop sharing notes with the team, and complain in an informal chat.",
          "Email the client right after the call listing everything your teammate got wrong.",
        ],
        answerIndex: 1,
        explanation: "Clients expect a unified delivery team on calls; handling interpersonal credit privately first shows maturity while preserving factual audit trails if needed later.",
        optionBreakdown: [
          { why: "Publicly arguing in front of a client embarrasses the company and distracts from project value.", whenToUse: "Never air internal credit disputes live on client demos.", example: "Protect client trust first; resolve internally second." },
          { why: "Demonstrates poise under pressure, protects client experience, and addresses the coworker directly and constructively before escalating.", whenToUse: "Always address peer credit misunderstandings 1-on-1 first unless systemic behavior harms reviews.", example: "Private 5-minute sync clarifies ownership calmly." },
          { why: "Passive retaliation damages future sprints while letting misattribution become habit.", whenToUse: "Avoid silent resentment or gossip.", example: "Communicate directly rather than withdrawing." },
          { why: "Sending client emails attacking a teammate breaks professional ethics and team credibility.", whenToUse: "Never drag clients into internal peer conflicts.", example: "Escalate internally through lead if unresolved." },
        ],
      },
      {
        id: "cgc-sar3",
        topic: "SAR • Onboarding Struggling New Hire",
        question: "You notice a newly joined fresher on your Capgemini module has been stuck on a local Docker environment error for nearly two days without asking for help during standup. What should you do?",
        options: [
          "Wait until they ask explicitly so they learn independent debugging.",
          "Point out in public standup that their ticket hasn't moved in two days.",
          "Reach out privately for a friendly 15-minute pair-debugging session, fix the blocker together, and share a brief setup FAQ note so future joiners avoid it.",
          "Reassign their ticket to yourself without informing them.",
        ],
        answerIndex: 2,
        explanation: "High-scoring CAP/Exceller SAR choices prioritize psychological safety, proactive mentorship, and systemic documentation (fixing both today's blocker and tomorrow's onboarding).",
        optionBreakdown: [
          { why: "Letting a fresher stay silently blocked for 48+ hours hurts both sprint velocity and morale.", whenToUse: "Let teammates try briefly (1–2h), not burn two full sprint days silently.", example: "Proactive check-ins save whole sprint days." },
          { why: "Publicly calling out a struggling fresher damages trust and makes them even less likely to speak up.", whenToUse: "Praise in public, coach privately.", example: "Avoid public shaming in standups." },
          { why: "Combines empathy, rapid unblocking (15-min pairing), and team-wide reuse (FAQ doc).", whenToUse: "Pick answers that unblock people privately AND document fixes for the whole team.", example: "Updated README onboarding tips for next batch." },
          { why: "Stealing tickets without dialogue strips learning opportunity and confuses ownership.", whenToUse: "Reassign only with lead alignment and teammate discussion.", example: "Mentor first, rebalance workload transparently." },
        ],
      },
      {
        id: "cgc-sar4",
        topic: "SAR • Ambiguous Requirement Before Dev Freeze",
        question: "Two hours before development sprint freeze, you notice an API payload rule in the user story contradicts an earlier compliance email from the client's security lead. What is your best step?",
        options: [
          "Code what seems easier and wait for QA to raise a defect next week.",
          "Send a concise written message tagging both the Product Owner and Tech Lead showing the exact conflict, propose the compliant default option, and ask for sign-off before freeze.",
          "Pause all work on the sprint completely until next week's grooming session.",
          "Ask another junior developer what they think and silently implement their guess.",
        ],
        answerIndex: 1,
        explanation: "Surfacing written ambiguity early with a concrete compliant recommendation protects audit security and keeps sprint velocity moving.",
        optionBreakdown: [
          { why: "Deliberately shipping known security contradictions wastes QA time and creates audit risk.", whenToUse: "Never defer known spec/compliance clashes into QA.", example: "Catch contradictions before coding freezes." },
          { why: "Takes ownership: surfaces evidence, loops in decision-makers (PO + Lead), and presents a solution rather than just an open problem.", whenToUse: "Bring decision-makers a comparison + recommended compliant choice cleanly.", example: "Option A vs Compliance Note; recommending Option B." },
          { why: "Stopping everything without proactive escalation stalls unrelated sprint tasks unnecessarily.", whenToUse: "Keep parallel tasks moving while awaiting fast sign-off.", example: "Work unblocked subtasks while escalating decision." },
          { why: "Junior guesses cannot override documented client security rules.", whenToUse: "Always confirm compliance rules with PO/security lead.", example: "Never rely on unverified rumor for spec." },
        ],
      },
      {
        id: "cgc-sar5",
        topic: "SAR • Informal Scope Creep Request",
        question: "After sprint planning is locked, a client stakeholder drops an informal Teams message asking you to 'quickly add a custom CSV analytics export button by Wednesday — no need to bother your Scrum Master.' How should you handle it?",
        options: [
          "Build it quietly over two evenings to build personal rapport with the client.",
          "Reply politely that you would be glad to help, explain that all scope changes go through the Scrum Master/PM for capacity estimation and QA scheduling, and loop them in transparently.",
          "Ignore the Teams message completely until the next retro.",
          "Tell the stakeholder the team refuses ad-hoc requests.",
        ],
        answerIndex: 1,
        explanation: "Undocumented 'off-book' scope hurts sprint predictability, skips QA coverage, and sets unsustainable precedent. Transparent process redirection + warm tone is ideal.",
        optionBreakdown: [
          { why: "Hidden extra work steals time from committed sprint goals and ships untested UI without QA cycles.", whenToUse: "Avoid unlogged side commitments that undermine delivery predictability.", example: "Even small exports require regression checks." },
          { why: "Maintains client warmth while honoring agile governance, capacity planning, and QA scheduling.", whenToUse: "Say yes constructively through official triage/PM channels.", example: "Happy to prioritize once logged in Jira!" },
          { why: "Ghosting stakeholders breeds frustration and poor client satisfaction scores.", whenToUse: "Always reply promptly and transparently.", example: "Respond within a few hours." },
          { why: "Sounding rigid without explaining capacity/QA benefit strains client relationships.", whenToUse: "Frame process around quality and reliable timelines.", example: "Explain how tracking protects QA readiness." },
        ],
      },
      {
        id: "cgc-sar6",
        topic: "SAR • Repeated Post-Demo Build Flakiness",
        question: "Your module works on every developer's laptop, yet two consecutive weekly demos failed because staging environment secrets were misaligned. What action prevents a third recurrence?",
        options: [
          "Blame the infrastructure team during the next weekly status call.",
          "Take pre-demo screenshots on your laptop as a backup slide only.",
          "Write an automated pre-demo staging health check script and checklist verifying environment variables 24 hours before every client call.",
          "Ask developers to hardcode fallback demo keys inside application code temporarily.",
        ],
        answerIndex: 2,
        explanation: "Proactive systemic automation (24h pre-flight verification + config parity checks) prevents repeat demo failures instead of finger-pointing or insecure hacks.",
        optionBreakdown: [
          { why: "Blaming another team after two identical failures fixes zero root causes.", whenToUse: "Focus on engineering safeguards rather than blame.", example: "Own shared release reliability." },
          { why: "Screenshots only mask broken staging deployments without fixing environment drift.", whenToUse: "Screenshots are a fallback visual aid, never a fix for broken staging.", example: "Fix the staging health check." },
          { why: "Eliminates human forgetfulness systematically through repeatable CI/pre-flight validation.", whenToUse: "Pick answers that turn recurring incidents into automated preventive checks.", example: "24h automated smoke pipeline before demo." },
          { why: "Hardcoding credentials in source code violates basic security hygiene.", whenToUse: "NEVER commit or hardcode secrets in repo code.", example: "Use env validation without committing keys." },
        ],
      },
    ],
    rc: [
      {
        id: "cgc-rc1",
        topic: "Reading Comprehension • Main Idea",
        passage:
          "Over the past three years, enterprise software consultancies have adopted AI coding assistants across starter scaffolding, unit-test boilerplate, and legacy code explanation. Early productivity studies showed developers completed isolated tasks noticeably faster; however, longer-term maintenance audits revealed a subtler risk. When junior engineers accepted multi-file suggestions without tracing edge-case inputs or security permissions, subtle defects shifted downstream into late integration testing, where fixing them cost roughly four times more effort than catching them during initial design. Consequently, leading engineering organizations now treat AI tools as high-speed drafting partners paired with mandatory human invariant checks, automated static security scans, and strict reviewer accountability.",
        question: "Which statement best captures the central idea of the passage?",
        options: [
          "AI coding assistants slow down initial software scaffolding and should be banned from enterprise teams.",
          "AI coding assistants accelerate early drafting but require structured human review and automated security checks to prevent costly downstream defects.",
          "Junior engineers are no longer needed for integration testing once AI tools generate unit-test boilerplate.",
          "Static security scans alone guarantee defect-free legacy software migrations.",
        ],
        answerIndex: 1,
        explanation: "The passage balances fast early drafting against downstream integration defects, concluding that human invariant checks + static security scans make AI assistants effective.",
        optionBreakdown: [
          { why: "Directly contradicts the text ('completed isolated tasks noticeably faster' and treated as 'drafting partners').", whenToUse: "Avoid extreme 'should be banned' options unsupported by evidence.", example: "Look for balanced nuance." },
          { why: "Synthesizes both halves accurately: speed gains + late-stage defect risk + structured governance.", whenToUse: "Choose the main idea that covers BOTH the premise and the 'Consequently...' conclusion.", example: "Balanced thesis captures the full arc." },
          { why: "Misrepresents the passage — unreviewed boilerplate actually increased integration testing burden.", whenToUse: "Verify causality direction in detail questions.", example: "Re-read 'subtle defects shifted downstream'." },
          { why: "Overstates static scans ('alone guarantee'), whereas the text requires pairing with human invariant checks.", whenToUse: "Watch out for absolute words like 'alone' or 'always'.", example: "Multiple safeguards work together." },
        ],
      },
      {
        id: "cgc-rc2",
        topic: "Reading Comprehension • Specific Detail",
        passage:
          "Over the past three years, enterprise software consultancies have adopted AI coding assistants across starter scaffolding, unit-test boilerplate, and legacy code explanation. Early productivity studies showed developers completed isolated tasks noticeably faster; however, longer-term maintenance audits revealed a subtler risk. When junior engineers accepted multi-file suggestions without tracing edge-case inputs or security permissions, subtle defects shifted downstream into late integration testing, where fixing them cost roughly four times more effort than catching them during initial design. Consequently, leading engineering organizations now treat AI tools as high-speed drafting partners paired with mandatory human invariant checks, automated static security scans, and strict reviewer accountability.",
        question: "According to the maintenance audits described in the passage, why did overall fixing effort rise when multi-file suggestions were accepted uncritically?",
        options: [
          "License fees for enterprise AI assistants quadrupled during the audit year.",
          "Defects migrated into late integration testing, where remediation took roughly four times the effort of early design detection.",
          "AI assistants refused to explain legacy code structures accurately.",
          "Senior reviewers were removed from pull request approvals.",
        ],
        answerIndex: 1,
        explanation: "Line 4 explicitly states: 'subtle defects shifted downstream into late integration testing, where fixing them cost roughly four times more effort than catching them during initial design.'",
        optionBreakdown: [
          { why: "Outsider detail: license fees are never mentioned anywhere in the passage.", whenToUse: "Reject choices introducing financial topics absent from the text.", example: "Stick strictly to text evidence." },
          { why: "Direct paraphrase of the 'subtle defects shifted downstream... cost roughly four times more effort' sentence.", whenToUse: "Match 'why effort rose' directly to stated mechanism in the text.", example: "Late integration catches cost 4x design fixes." },
          { why: "Contradicts text which lists 'legacy code explanation' as a standard AI adoption area without saying it refused.", whenToUse: "Check polarity vs actual claims.", example: "Legacies were an adoption use case." },
          { why: "Author mentions strict reviewer accountability rather than removing senior reviewers.", whenToUse: "Avoid fabricating policies not written.", example: "Review accountability increased." },
        ],
      },
      {
        id: "cgc-rc3",
        topic: "Reading Comprehension • Contextual Vocabulary",
        passage:
          "Over the past three years, enterprise software consultancies have adopted AI coding assistants across starter scaffolding, unit-test boilerplate, and legacy code explanation. Early productivity studies showed developers completed isolated tasks noticeably faster; however, longer-term maintenance audits revealed a subtler risk. When junior engineers accepted multi-file suggestions without tracing edge-case inputs or security permissions, subtle defects shifted downstream into late integration testing, where fixing them cost roughly four times more effort than catching them during initial design. Consequently, leading engineering organizations now treat AI tools as high-speed drafting partners paired with mandatory human invariant checks, automated static security scans, and strict reviewer accountability.",
        question: "In this passage, what is the closest meaning of 'subtler' in the phrase 'revealed a subtler risk'?",
        options: [
          "Complete and catastrophic",
          "Immediate and financially trivial",
          "Less obvious on first glance yet consequential over time",
          "Strictly Hardware-level",
        ],
        answerIndex: 2,
        explanation: "'Subtler risk' contrasts against obvious immediate speed wins: it was less visible during fast isolated coding, yet emerged meaningfully during long-term maintenance audits.",
        optionBreakdown: [
          { why: "Opposite of 'subtle', which denotes understated/hard-to-spot rather than loud catastrophe.", whenToUse: "Distinguish 'subtle' from 'catastrophic'.", example: "A subtle edge case vs crash." },
          { why: "Fails both halves — audits uncovered 4x cost downstream, not trivial impact.", whenToUse: "Check surrounding context clues ('4x cost').", example: "Downstream cost proves significance." },
          { why: "Accurately defines 'subtle' in an engineering-audit contrast ('early studies fast; however, longer-term audits revealed...').", whenToUse: "Read contrast transitions ('however') carefully to infer meaning.", example: "Less obvious initially, significant over time." },
          { why: "Passage deals strictly with software scaffolding, testing, and security permissions.", whenToUse: "Verify domain fit.", example: "Software logic, not hardware." },
        ],
      },
      {
        id: "cgc-rc4",
        topic: "Reading Comprehension • Author's Recommendation",
        passage:
          "Over the past three years, enterprise software consultancies have adopted AI coding assistants across starter scaffolding, unit-test boilerplate, and legacy code explanation. Early productivity studies showed developers completed isolated tasks noticeably faster; however, longer-term maintenance audits revealed a subtler risk. When junior engineers accepted multi-file suggestions without tracing edge-case inputs or security permissions, subtle defects shifted downstream into late integration testing, where fixing them cost roughly four times more effort than catching them during initial design. Consequently, leading engineering organizations now treat AI tools as high-speed drafting partners paired with mandatory human invariant checks, automated static security scans, and strict reviewer accountability.",
        question: "How do leading engineering organizations currently position AI assistants in their workflow?",
        options: [
          "As autonomous deployment approvers bypassing security scans",
          "As drafting partners backed by human invariant verification, static scans, and accountable code reviewers",
          "Only for rewriting documentation after product launch",
          "Strictly for isolated single-file scripts with no unit tests",
        ],
        answerIndex: 1,
        explanation: "Final sentence: 'treat AI tools as high-speed drafting partners paired with mandatory human invariant checks, automated static security scans, and strict reviewer accountability.'",
        optionBreakdown: [
          { why: "Opposes the passage's insistence on human checks and automated static scans.", whenToUse: "Reject choices claiming AI replaces security governance.", example: "Human accountability stays central." },
          { why: "Exact match to the concluding sentence listing drafting partner + 3 safeguards.", whenToUse: "Look for final summary/consequence statements when asked about current best practice.", example: "'Consequently, leading organizations...'." },
          { why: "Ignores scaffolding, unit-test boilerplate, and legacy explanation mentioned upfront.", whenToUse: "Do not overly narrow the listed use cases.", example: "Code drafting is primary." },
          { why: "Directly contradicts 'unit-test boilerplate' and multi-file scaffolding.", whenToUse: "Check factual fidelity to sentence 1.", example: "Unit-test generation is explicitly cited." },
        ],
      },
    ],
    listening: [
      {
        id: "cgc-ls1",
        title: "Release Freeze & Rollback Plan Call",
        speaker: "Ananya (Release Manager)",
        audioScript:
          "Good afternoon team. Tomorrow's payment microservice cutover begins at 11:30 PM IST, not 10:00 PM as listed in last Friday's slide deck. During the 45-minute maintenance window, checkout traffic will route to our read-only backup queue. If error rates stay above 1.2 percent for three consecutive minutes after traffic switches back, on-call engineers must trigger the automated Helm rollback script right away rather than debugging live in the cluster. Please sign off your configuration PRs before 5:00 PM today.",
        question: "When must engineers trigger the automated Helm rollback script during cutover?",
        options: [
          "Immediately at 10:00 PM if QA finishes late",
          "If error rates stay above 1.2 percent for three consecutive minutes after traffic switches back",
          "Only after manually debugging production pods for 45 minutes",
          "Every Friday at 5:00 PM regardless of error rates",
        ],
        answerIndex: 1,
        explanation: "Audio specifically warns: trigger rollback if error rates remain > 1.2% for 3 consecutive minutes instead of live cluster debugging.",
        optionBreakdown: [
          { why: "10:00 PM was last Friday's outdated time; new start is 11:30 PM.", whenToUse: "Listen closely for corrections ('not X as listed earlier').", example: "Always trust the updated schedule." },
          { why: "Matches exact numeric threshold ('above 1.2 percent for three consecutive minutes').", whenToUse: "Jot down percentages and durations immediately on first listen.", example: "1.2% for 3 consecutive mins -> rollback." },
          { why: "Speaker explicitly says NOT to debug live in the cluster.", whenToUse: "Catch negative constraints ('rather than...').", example: "Automated rollback > live SSH." },
          { why: "5:00 PM today is the PR sign-off deadline, not a rollback trigger.", whenToUse: "Separate prerequisite deadlines from runtime thresholds.", example: "Keep event times tagged." },
        ],
      },
      {
        id: "cgc-ls2",
        title: "Cloud FinOps Weekly Alert",
        speaker: "Karthik (Cloud Architect)",
        audioScript:
          "Quick heads-up from our monthly FinOps review: development cluster costs jumped 28 percent in November, almost entirely because 14 GPU test instances stayed running across four consecutive weekends after nightly load jobs failed to call their shutdown webhook. Starting Monday, our tagging policy automatically stops untagged non-production VMs at 8:00 PM daily unless tagged with 'keep-alive-approved' by a Tech Lead.",
        question: "What caused the 28 percent jump in November development cluster spend?",
        options: [
          "Production customer traffic doubled unexpectedly",
          "Fourteen GPU test instances stayed active over four weekends due to failed shutdown webhooks",
          "Engineers intentionally tagged every VM with 'keep-alive-approved'",
          "Database backups were replicated across twelve regions",
        ],
        answerIndex: 1,
        explanation: "Audio pinpoints 14 GPU test instances remaining idle/active over 4 weekends because nightly load jobs didn't call the shutdown webhook.",
        optionBreakdown: [
          { why: "Production traffic isn't mentioned — spike occurred inside development clusters.", whenToUse: "Distinguish dev environments from production traffic.", example: "FinOps issue was dev GPU instances." },
          { why: "Exact count (14 GPUs), duration (4 weekends), and root cause (shutdown webhook failure).", whenToUse: "Capture numbers + technical cause in Listening clips.", example: "14 GPU nodes x 4 weekends." },
          { why: "'keep-alive-approved' is the NEW future exemption policy starting Monday.", whenToUse: "Separate past cause from upcoming prevention rule.", example: "Chronology anchor." },
          { why: "Multi-region backups are never discussed in the audio clip.", whenToUse: "Reject unmentioned distractor topics.", example: "Stick to clip facts." },
        ],
      },
      {
        id: "cgc-ls3",
        title: "QA Accessibility Defect Handoff",
        speaker: "Meera (QA Lead)",
        audioScript:
          "Hi frontend crew, three accessibility blockers appeared on the loan calculator build during keyboard navigation testing. First, pressing Tab traps focus inside the EMI slider tooltip; second, all validation error banners lack live ARIA announcements for screen readers; and third, contrast on disabled Submit buttons passes visually, so no color change is needed there—only focus trapping and ARIA alerts block release. Let's patch both before 2:00 PM verification.",
        question: "Which two issues actually block the loan calculator build from passing accessibility review?",
        options: [
          "Disabled button contrast and missing tooltip animations",
          "Tab focus trapping in the EMI slider tooltip and missing ARIA announcements on validation errors",
          "Slow API latency and mobile font sizing",
          "Tab focus trapping and disabled Submit button color contrast",
        ],
        answerIndex: 1,
        explanation: "Speaker explicitly clears disabled button contrast ('passes visually, so no color change is needed there') and identifies only Tab focus trap + missing ARIA live announcements as blockers.",
        optionBreakdown: [
          { why: "Audio explicitly rules out disabled button contrast as NOT needing changes.", whenToUse: "Listen carefully for 'passes / no change needed' exceptions.", example: "Watch for mid-sentence exclusions." },
          { why: "Exact pair stated: (1) focus trap inside EMI slider tooltip + (2) validation error banners lacking live ARIA announcements.", whenToUse: "Track numbered lists ('First..., second..., third passes').", example: "Both blockers named clearly." },
          { why: "API latency and fonts are never mentioned.", whenToUse: "Filter out invented items.", example: "Focused on keyboard & screen-reader bugs." },
          { why: "Falsely includes disabled Submit button contrast which passed visually.", whenToUse: "Exclude items cleared by the speaker.", example: "Double-check #3's clearance." },
        ],
      },
      {
        id: "cgc-ls4",
        title: "Security Phishing Drill Debrief",
        speaker: "Rohan (Security Operations)",
        audioScript:
          "Thanks everyone for completing Q4's phishing simulation. Out of 240 new campus hires, 82 percent correctly reported the simulated vendor invoice email within 20 minutes using the Outlook Report button. Only 11 people clicked the sample link, and zero entered staging credentials—down sharply from 39 link clicks during last quarter's onboarding cohort. Everyone will receive a short two-minute micro-module by Thursday to keep sharp.",
        question: "How many new campus hires clicked the simulated phishing link in Q4's drill?",
        options: [
          "39 hires",
          "240 hires",
          "11 hires",
          "82 hires",
        ],
        answerIndex: 2,
        explanation: "Audio distinguishes clearly: 240 total hires, 82% reported it properly, 39 clicked LAST quarter, and only 11 clicked during Q4's simulation.",
        optionBreakdown: [
          { why: "39 was LAST quarter's link-click count, included as a historical baseline distractor.", whenToUse: "Separate 'last quarter' vs 'this quarter (Q4)' figures.", example: "Current Q4 = 11; previous = 39." },
          { why: "240 is the total number of new hires in the cohort.", whenToUse: "Distinguish denominator total from subset count.", example: "11 out of 240 clicked." },
          { why: "Exact count stated: 'Only 11 people clicked the sample link, and zero entered staging credentials.'", whenToUse: "Track every metric label carefully while listening once.", example: "11 clicked, 0 submitted credentials." },
          { why: "82 was a PERCENTAGE who reported properly, not a count of link clickers.", whenToUse: "Never confuse percentages (%) with headcounts.", example: "82% reported != 82 clicked." },
        ],
      },
    ],
    writing: [
      {
        id: "cgc-wr1",
        title: "Email 1 • Escalating Missing Third-Party API Sandbox Credentials",
        minWords: 75,
        maxWords: 150,
        prompt:
          "Write a formal email to your Delivery Manager (Ms. Nair) stating that testing for the Payment Gateway module is blocked because the third-party vendor has not issued UAT sandbox keys after two follow-ups. Specify the impact (two-day delay on integration QA if not received by tomorrow 12:00 PM) and propose running mock-server unit tests in parallel while escalating with the vendor.",
        requiredElements: [
          { label: "Subject Line", pattern: "subject:" },
          { label: "Polite Salutation (Dear Ms. Nair)", pattern: "(dear|hi)\\s+(ms\\.|mrs\\.|nair|manager)" },
          { label: "Exact Blocker (UAT Sandbox Keys / Payment Gateway)", pattern: "(sandbox|uat|key|gateway|credential)" },
          { label: "Clear Impact & Deadline (12:00 PM / delay)", pattern: "(impact|delay|tomorrow|12:?00|qa|integration)" },
          { label: "Proactive Mitigation (Mock / Parallel Unit Tests)", pattern: "(mock|parallel|unit|mitigat|workaround)" },
          { label: "Professional Sign-off", pattern: "(regards|sincerely|thanks)" },
        ],
        modelEmail: `Subject: Escalation & Mitigation Plan: Pending UAT Sandbox Keys for Payment Module

Dear Ms. Nair,

I am writing to inform you that end-to-end integration testing for our Payment Gateway module is currently blocked pending UAT sandbox API keys from the third-party vendor, despite two reminder emails sent on Monday and Wednesday.

If we do not receive active credentials by tomorrow at 12:00 PM, our integration QA sign-off risks a two-day schedule delay. To protect sprint momentum in parallel, our team has begun validating payload schemas and webhook error handling against a local mock server so only live connectivity verification remains once keys arrive.

Could you please escalate this request with the vendor account lead today so we stay on track for Friday's release gate?

Best regards,
Riya Sharma
Software Engineer Trainee`,
      },
      {
        id: "cgc-wr2",
        title: "Email 2 • Post-Incident Root Cause & Preventive Plan Summary",
        minWords: 80,
        maxWords: 155,
        prompt:
          "Write a crisp client-ready summary email informing stakeholders that a 15-minute API timeout earlier today was caused by an expired OAuth token configuration in staging, confirm full service restoration at 10:45 AM with zero data loss, and outline automated renewal alerts to prevent recurrence.",
        requiredElements: [
          { label: "Subject Line", pattern: "subject:" },
          { label: "Polite Greeting", pattern: "(dear|hello)\\s+[a-z]+" },
          { label: "Root Cause (OAuth / Token / Config)", pattern: "(oauth|token|expir|config|timeout)" },
          { label: "Restoration & Zero Data Loss", pattern: "(restor|10:45|zero\\s+data\\s+loss|resolv)" },
          { label: "Preventive Safeguard (Automated Alert / Monitoring)", pattern: "(automat|alert|prevent|monitor|renewal)" },
          { label: "Formal Closing", pattern: "(regards|sincerely|thank you)" },
        ],
        modelEmail: `Subject: Resolution Summary: Temporary API Timeout Resolved with Zero Data Loss

Dear Client Operations Team,

I am writing to confirm that the brief 15-minute API timeout experienced earlier today was completely resolved and full service stability was restored by 10:45 AM IST with zero data loss or dropped transactions.

Our engineering triage traced the root cause to an expired OAuth service token inside our secondary staging configuration following overnight certificate rotation. Once renewed, queue backlogs cleared within three minutes.

To eliminate similar disruptions permanently, we are adding automated 14-day certificate and token expiry alerts directly into our deployment health pipeline by end of day. Thank you for your patience, and please let us know if any verification logs would be helpful.

Sincerely,
Aarav Verma
Application Support Team`,
      },
    ],
    spoken: [
      {
        id: "cgc-sp1",
        title: "Spoken Prompt 1 • Explaining a Technical Bug to a Non-Technical Client",
        prepSeconds: 45,
        speakSeconds: 90,
        minWords: 100,
        prompt:
          "Imagine a non-technical business client asks why an order summary report timed out during month-end closing. Explain the technical cause (unindexed database join / cache miss) in clear everyday language without confusing jargon.",
        tipChecklist: [
          "Empathy Opening (20 words): Validate why reliable month-end reporting matters to them.",
          "Everyday Analogy (45 words): Compare an unindexed table scan to flipping page-by-page without a book index.",
          "Concrete Action & Result (30 words): Adding the index cut lookup time from 40 seconds to under 1 second.",
          "Preventive Reassurance (20 words): Explain load testing before next month-end.",
        ],
        modelScript:
          "First, I completely understand how critical reliable month-end financial summaries are for your operations team. To explain what happened simply: when your report requested thousands of invoices together yesterday, our software had to inspect every single folder one by one because a master directory index was missing. Imagine searching a thousand-page catalog without an alphabetical index at the back; during busy month-end hours, that slow lookup temporarily exceeded the browser waiting limit. Last evening, our team added the missing index directory and tested the exact peak invoice volume in staging. As a result, the same month-end summary now loads in under one second rather than timing out, and we added automated speed alerts ahead of future billing cycles.",
      },
      {
        id: "cgc-sp2",
        title: "Spoken Prompt 2 • Managing Competing High-Priority Deadlines",
        prepSeconds: 45,
        speakSeconds: 90,
        minWords: 100,
        prompt:
          "Describe a time you had two urgent deadlines colliding in the same week — such as a project submission and a coding assessment or sprint bug fix. How did you prioritize and deliver both on time?",
        tipChecklist: [
          "Specific Conflict (25 words): State both competing deadlines clearly.",
          "Triage Method (45 words): Explain breaking tasks into critical-path milestones vs nice-to-haves.",
          "Communication & Execution (30 words): Mention proactive stakeholder updates and focused time-blocking.",
          "Measured Outcome (20 words): Both delivered cleanly without last-minute panic.",
        ],
        modelScript:
          "Last semester, two urgent deadlines collided in the same week: our four-member capstone backend integration freeze on Thursday afternoon and a mandatory technical coding evaluation on Friday morning. Instead of pulling erratic late nights switching randomly between both, I spent twenty minutes Monday mapping dependencies on paper. I separated non-negotiable API contract tasks that blocked my teammates from optional UI animations, and scheduled focused morning blocks for capstone integration while reserving crisp evening hours for coding practice. I also updated our team lead early about Thursday's afternoon handoff window so nobody was surprised. Because critical API endpoints merged on Wednesday evening with passing integration tests, I approached Friday's assessment well rested and cleared both milestones ahead of schedule.",
      },
    ],
  },
];

export const CAPGEMINI_PDF_DIRECT_LINKS = [
  {
    name: "Aptitude-Test.pdf — Speed, Time, Work, Ratios & Partnerships PYQs",
    file: "Aptitude-Test.pdf",
    repo: "rajeevranjancom / Placement_paper",
    era: "2016–2019 CoCubes PDF",
    detail: "Direct GitHub PDF covering classic kmph/mps, Time & Work, Pipe/Tank, and Simple Interest PYQs (key questions verified & embedded in Vault).",
    url: "https://github.com/rajeevranjancom/Placement_paper/blob/master/Capgemini/Aptitude-Test.pdf",
  },
  {
    name: "cg-pp.pdf — Capgemini Sample Paper (25 Quant + 30 Reasoning Qs)",
    file: "cg-pp.pdf",
    repo: "rajeevranjancom / Placement_paper",
    era: "2016–2019 Classic PDF",
    detail: "14-page full sample PDF featuring printer speed, shares, train-platform, 6561 balls balance puzzle, ship captains order & syllogisms.",
    url: "https://github.com/rajeevranjancom/Placement_paper/blob/master/Capgemini/cg-pp.pdf",
  },
  {
    name: "cap-gemini-pp.pdf — Written Paper + Logical Seating + GD/TR/HR Flow",
    file: "cap-gemini-pp.pdf",
    repo: "rajeevranjancom / Placement_paper",
    era: "Legacy + Core Fundamentals",
    detail: "8-page PDF with 6-office smoking/adjacency arrangement, Robot WALKX/WALKY, Pepsi Cup table, Cryptarithmetic & Technical/HR transcript.",
    url: "https://github.com/rajeevranjancom/Placement_paper/blob/master/Capgemini/cap-gemini-pp.pdf",
  },
  {
    name: "capgemini-placement-paper.pdf — 20-Page Quant & Analytical LR Compendium",
    file: "capgemini-placement-paper.pdf",
    repo: "rajeevranjancom / Placement_paper",
    era: "2016–2019 Archive PDF",
    detail: "20-page collection of profit/loss, algebra systems, data sufficiency, coins distribution & inference drills.",
    url: "https://github.com/rajeevranjancom/Placement_paper/blob/master/Capgemini/capgemini-placement-paper.pdf",
  },
  {
    name: "capgemini-pp2.pdf — 50-Q Pattern Breakdown + Real TR/HR Interview Q&A",
    file: "capgemini-pp2.pdf",
    repo: "rajeevranjancom / Placement_paper",
    era: "Technical & HR Transcript",
    detail: "Includes section-cutoff strategy plus actual TR DBMS normalization/Fibonacci & HR panel questions.",
    url: "https://github.com/rajeevranjancom/Placement_paper/blob/master/Capgemini/capgemini-pp2.pdf",
  },
  {
    name: "Reasoning-1.pdf — Logical & Analytical Reasoning Bank PDF",
    file: "Reasoning-1.pdf",
    repo: "rajeevranjancom / Placement_paper",
    era: "Logical Reasoning PDF",
    detail: "Direct GitHub Reasoning PDF covering deductions, arrangements, and visual/analytical reasoning drills.",
    url: "https://github.com/rajeevranjancom/Placement_paper/blob/master/Capgemini/Reasoning-1.pdf",
  },
  {
    name: "capgemini-1.md .. capgemini-5.md — 2023–2025 All-Round Technical & HR Logs",
    file: "capgemini-1..5.md",
    repo: "sumitsingh4411 / interview-rounds",
    era: "2023–2025 Offer Logs",
    detail: "5 structured candidate drives (Junior Backend, Fullstack, Intern, Frontend, Mid) covering OA, DSA, Tech Deep-Dive, Hiring Manager & HR.",
    url: "https://github.com/sumitsingh4411/interview-rounds/blob/main/content/interviews/capgemini-1.md",
  },
  {
    name: "Coding Questions 1–5 — Capgemini Most Repeated String/Array Coding Problems",
    file: "Coding question 1..5",
    repo: "NiharikaSharma18 / prepinsta-capgemini-coding-questions",
    era: "2022–2026 Coding Round",
    detail: "Direct coding implementations for Capgemini's high-frequency String/Array coding round.",
    url: "https://github.com/NiharikaSharma18/prepinsta-capgemini-coding-questions",
  },
];

export const CAPGEMINI_10YR_GITHUB_LINKS = [
  {
    name: "rajeevranjancom / Placement_paper — Capgemini PDFs (Aptitude, Reasoning, CoCubes Archive)",
    era: "2016–2020 Classic Archive",
    round: "Aptitude · Reasoning · Sample PDFs",
    detail: "6 full downloadable community PDFs: Aptitude-Test.pdf, Reasoning-1.pdf, cap-gemini-pp.pdf, capgemini-placement-paper.pdf, capgemini-pp2.pdf, cg-pp.pdf.",
    url: "https://github.com/rajeevranjancom/Placement_paper/tree/master/Capgemini",
  },
  {
    name: "sumitsingh4411 / interview-rounds — Capgemini 2023–2025 Candidate Experiences",
    era: "2023–2025 Exceller & Tech",
    round: "Online Assessment · Technical · HR",
    detail: "Real 2023–2025 interview breakdowns (capgemini-1.md to capgemini-5.md covering Backend, Fullstack, Intern, Frontend drives + Pseudocode/OOP/DBMS/SQL questions).",
    url: "https://github.com/sumitsingh4411/interview-rounds/blob/main/content/companies/capgemini.md",
  },
  {
    name: "abhishek2s / campus-placement-prep — 2025 Live Pseudocode Question Photos",
    era: "2025 Live Screenshots",
    round: "Pseudocode Elimination Gate",
    detail: "Crowd-collected 2025 candidate pseudocode & output tracing screenshots captured across June–August 2025 placement drives.",
    url: "https://github.com/abhishek2s/campus-placement-prep/tree/main/pseudocode",
  },
  {
    name: "Antarip1047 / Placement-PYQ — Capgemini Solved Java Coding PYQs",
    era: "2021–2026 Coding Round",
    round: "DSA Coding (Strings & Arrays)",
    detail: "Verified working solutions for repeated Capgemini problems: Move # to Front (capgemini_01.java), Run-Length String Compression (02), Element Frequency (04), Algebraic Cube (05), Dealership Tyres (06).",
    url: "https://github.com/Antarip1047/Placement-PYQ",
  },
  {
    name: "NiharikaSharma18 / prepinsta-capgemini-coding-questions",
    era: "2022–2026 Coding & Arrays",
    round: "Coding Solutions (1–5)",
    detail: "Clean student-maintained repository of Capgemini's top 5 most repeated coding round problem implementations.",
    url: "https://github.com/NiharikaSharma18/prepinsta-capgemini-coding-questions",
  },
  {
    name: "mustakriyaj / Capgemini-ADAPT — Onboarding RDBMS, Web & Case Study Track",
    era: "Post-Selection ADAPT Training",
    round: "RDBMS · HTML/CSS/JS · Case Study",
    detail: "After clearing Capgemini's hiring rounds, freshers undergo ADAPT training & assessments — inspect real ADAPT sprint & RDBMS exercises here.",
    url: "https://github.com/mustakriyaj/Capgemini-ADAPT",
  },
];
