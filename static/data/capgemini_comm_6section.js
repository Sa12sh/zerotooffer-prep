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
