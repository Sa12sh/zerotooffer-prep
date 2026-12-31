// Daily Tongue Twisters & Pronunciation Bank (30 quotes across 6 core sound targets)
// Designed for Indian/fresher placement, Versant/SVAR & interview clarity.

export const TWISTER_GROUPS = [
  "S vs SH",
  "V vs W",
  "P/F & B/V",
  "TH Sounds",
  "R/L & Clusters",
  "Clarity & Tech",
];

export const TWISTER_DAILY_TARGET_QUOTES = 3;
export const TWISTER_REPS_PER_QUOTE = 5;

export const TWISTER_REP_LADDER = [
  { rep: 1, label: "Slow & Clear", rate: 0.7, cue: "Over-pronounce every consonant and watch your lip/tongue position." },
  { rep: 2, label: "Chunked", rate: 0.85, cue: "Tap each chunk below, pause briefly between chunks, nail the tricky contrast." },
  { rep: 3, label: "Natural Pace", rate: 1.0, cue: "Read smoothly at normal interview speed — keep word endings crisp." },
  { rep: 4, label: "Steady Flow", rate: 1.1, cue: "Keep a calm rhythm with zero fillers ('uh', 'um') or skipped syllables." },
  { rep: 5, label: "Exam Crisp", rate: 1.15, cue: "Final confident rep — speak slightly faster without slurring any sound." },
];

export const TONGUE_TWISTERS = [
  // --- S vs SH (5) ---
  {
    id: "tt-01",
    group: "S vs SH",
    difficulty: "Easy",
    text: "She sells seashells by the seashore.",
    focusSounds: ["sh", "s"],
    mouthTip: "Round your lips forward for SH ('shhh'); flatten them into a slight smile for S ('sss').",
    commonTrap: "Blending 'sells' and 'shells' into the same sound — keep the hiss sharp on 'sells' and softer/wider on 'shells'.",
    slowChunks: ["She sells", "seashells", "by the seashore."],
    syllableBeat: "SHE sells SEA-shells by the SEA-shore.",
    targetWpm: "90–130",
  },
  {
    id: "tt-02",
    group: "S vs SH",
    difficulty: "Medium",
    text: "Six sleek swans swam swiftly southwards.",
    focusSounds: ["s", "sw"],
    mouthTip: "For 'sw', start with a sharp S smile and glide immediately into rounded lips for W.",
    commonTrap: "Dropping the final 's' in 'swans' and 'southwards' — hear the light buzz at each word ending.",
    slowChunks: ["Six sleek swans", "swam swiftly", "southwards."],
    syllableBeat: "SIX sleek SWANS swam SWIFT-ly SOUTH-wards.",
    targetWpm: "90–125",
  },
  {
    id: "tt-03",
    group: "S vs SH",
    difficulty: "Medium",
    text: "Sure, she saw seven shiny silver ships sailing smoothly.",
    focusSounds: ["sh", "s"],
    mouthTip: "Notice 'sure' starts with SH, not S! Reset your mouth between 'saw' (S) and 'shiny' (SH).",
    commonTrap: "Saying 'sewer' or 'sur' instead of 'shur' for 'sure', or softening 'silver' ending.",
    slowChunks: ["Sure, she saw", "seven shiny silver ships", "sailing smoothly."],
    syllableBeat: "SURE, she saw SEV-en SHI-ny SIL-ver ships SAIL-ing SMOOTH-ly.",
    targetWpm: "95–130",
  },
  {
    id: "tt-04",
    group: "S vs SH",
    difficulty: "Hard",
    text: "The sixth sick sheikh's sixth sheep is sick.",
    focusSounds: ["s", "sh", "th"],
    mouthTip: "In 'sixth', slide smoothly from S to K to S to TH — slow down first so no letter drops.",
    commonTrap: "Skipping the middle K/S inside 'sixth' and turning 'sheikh's' into 'shake'.",
    slowChunks: ["The sixth", "sick sheikh's", "sixth sheep", "is sick."],
    syllableBeat: "The SIXTH sick SHEIKH'S sixth SHEEP is SICK.",
    targetWpm: "80–115",
  },
  {
    id: "tt-05",
    group: "S vs SH",
    difficulty: "Easy",
    text: "Seven selfish shellfish shook silently in the shallows.",
    focusSounds: ["s", "sh"],
    mouthTip: "Hold the SH in 'shellfish' and 'shook', then snap cleanly back to S in 'silently'.",
    commonTrap: "Swapping 'shellfish' with 'selfish' — say both back-to-back slowly twice.",
    slowChunks: ["Seven selfish", "shellfish", "shook silently", "in the shallows."],
    syllableBeat: "SEV-en SEL-fish SHELL-fish shook SI-lent-ly in the SHAL-lows.",
    targetWpm: "90–125",
  },

  // --- V vs W (5) ---
  {
    id: "tt-06",
    group: "V vs W",
    difficulty: "Easy",
    text: "Very well, we viewed vast valleys with warm winds.",
    focusSounds: ["v", "w"],
    mouthTip: "For V, lightly bite your lower lip with top teeth and vibrate. For W, round both lips like saying 'oo' — NO teeth!",
    commonTrap: "Indian English often swaps V and W ('wery' or 'vall'). Feel the buzz on your lower lip ONLY for V.",
    slowChunks: ["Very well,", "we viewed vast valleys", "with warm winds."],
    syllableBeat: "VER-y well, we VIEWED vast VAL-leys with WARM winds.",
    targetWpm: "90–130",
  },
  {
    id: "tt-07",
    group: "V vs W",
    difficulty: "Medium",
    text: "Which witch watched the vivid video while waiting?",
    focusSounds: ["w", "v"],
    mouthTip: "Keep lips rounded on 'which/witch/watched/while/waiting'; touch teeth to lip sharply twice in 'vivid'.",
    commonTrap: "Turning 'vivid' into 'wiwid' or adding an extra 'v' sound to 'which' and 'while'.",
    slowChunks: ["Which witch watched", "the vivid video", "while waiting?"],
    syllableBeat: "WHICH witch WATCHED the VIV-id VID-eo while WAIT-ing?",
    targetWpm: "90–125",
  },
  {
    id: "tt-08",
    group: "V vs W",
    difficulty: "Easy",
    text: "Will Wendy visit the vibrant village every Wednesday?",
    focusSounds: ["w", "v"],
    mouthTip: "Silent 'd' in 'Wednesday' (say 'WENZ-day'). Clearly vibrate your top teeth on lip for 'visit/vibrant/village/every'.",
    commonTrap: "Pronouncing 'Wed-nes-day' in 3 heavy syllables or saying 'wisit' instead of 'visit'.",
    slowChunks: ["Will Wendy visit", "the vibrant village", "every Wednesday?"],
    syllableBeat: "Will WEN-dy VIS-it the VI-brant VIL-lage EV-ery WENZ-day?",
    targetWpm: "95–130",
  },
  {
    id: "tt-09",
    group: "V vs W",
    difficulty: "Hard",
    text: "Five wise wolves viewed twelve vivid waves waving wildly.",
    focusSounds: ["v", "w", "f"],
    mouthTip: "Notice F (no voice) vs V (voiced vibration) vs W (rounded lips, no teeth) all inside one line.",
    commonTrap: "Dropping the 'v' in 'twelve' and 'five', making them sound like 'twel' or 'fife'.",
    slowChunks: ["Five wise wolves", "viewed twelve", "vivid waves", "waving wildly."],
    syllableBeat: "FIVE wise WOLVES viewed TWELVE VIV-id waves WAV-ing WILD-ly.",
    targetWpm: "85–120",
  },
  {
    id: "tt-10",
    group: "V vs W",
    difficulty: "Medium",
    text: "Vicky values wise reviews over wild guesses every week.",
    focusSounds: ["v", "w"],
    mouthTip: "Bounce cleanly between teeth-lip V ('Vicky/values/reviews/over/every') and rounded-lip W ('wise/wild/week').",
    commonTrap: "Using the same neutral lip shape for both 'reviews' and 'wise' — exaggerate the contrast on Rep 1.",
    slowChunks: ["Vicky values", "wise reviews", "over wild guesses", "every week."],
    syllableBeat: "VICK-y VAL-ues WISE re-VIEWS o-ver WILD guess-es EV-ery week.",
    targetWpm: "95–130",
  },

  // --- P/F & B/V (4) ---
  {
    id: "tt-11",
    group: "P/F & B/V",
    difficulty: "Easy",
    text: "Peter Piper picked a peck of pickled peppers.",
    focusSounds: ["p"],
    mouthTip: "Add a crisp tiny puff of air (aspiration) on stressed P sounds — hold a palm 2 inches away to feel it.",
    commonTrap: "Unaspirated P sounds flat (almost like B). Pop each stressed P cleanly.",
    slowChunks: ["Peter Piper picked", "a peck of", "pickled peppers."],
    syllableBeat: "PE-ter PI-per PICKED a PECK of PICK-led PEP-pers.",
    targetWpm: "95–135",
  },
  {
    id: "tt-12",
    group: "P/F & B/V",
    difficulty: "Medium",
    text: "Fresh French fried fish feeds five fine friends.",
    focusSounds: ["f", "fr"],
    mouthTip: "Let top teeth rest gently on lower lip and push steady air (no voice) — do NOT pop both lips like P.",
    commonTrap: "Replacing F with a breathy P/PH sound ('phresh' or 'phive'). Air must flow continuously.",
    slowChunks: ["Fresh French fried fish", "feeds five", "fine friends."],
    syllableBeat: "FRESH French FRIED fish FEEDS five FINE friends.",
    targetWpm: "90–125",
  },
  {
    id: "tt-13",
    group: "P/F & B/V",
    difficulty: "Medium",
    text: "Betty Botter bought some butter, but the butter was bitter.",
    focusSounds: ["b", "t"],
    mouthTip: "Close both lips cleanly for B (quick pop), tap the tongue ridge cleanly for T (not heavy retroflex).",
    commonTrap: "Swallowing final endings or rushing 'Botter / butter / bitter' so the middle vowels blur together.",
    slowChunks: ["Betty Botter", "bought some butter,", "but the butter", "was bitter."],
    syllableBeat: "BET-ty BOT-ter bought some BUT-ter, but the BUT-ter was BIT-ter.",
    targetWpm: "95–135",
  },
  {
    id: "tt-14",
    group: "P/F & B/V",
    difficulty: "Hard",
    text: "Fred fed Ted bread, and Ted fed Fred brave fresh bread.",
    focusSounds: ["f", "b", "d", "fr", "br"],
    mouthTip: "Keep continuous airflow on F ('Fred/fed/fresh') and a full two-lip seal + burst on B ('bread/brave').",
    commonTrap: "Mixing 'Fred fed' with 'Ted bread' or dropping the final crisp D sounds.",
    slowChunks: ["Fred fed Ted bread,", "and Ted fed Fred", "brave fresh bread."],
    syllableBeat: "FRED fed TED bread, and TED fed FRED brave FRESH bread.",
    targetWpm: "90–125",
  },

  // --- TH Sounds (5) ---
  {
    id: "tt-15",
    group: "TH Sounds",
    difficulty: "Easy",
    text: "Three free throws thrill thirty thoughtful athletes.",
    focusSounds: ["th", "f", "r"],
    mouthTip: "Gently place the tip of your tongue right between your front teeth and blow air for TH (unvoiced, NOT 't' or 'th' heavy stop).",
    commonTrap: "Saying 'tree free trows' or heavy aspirated 'thhree' — keep the tongue sliding air, not tapping hard.",
    slowChunks: ["Three free throws", "thrill thirty", "thoughtful athletes."],
    syllableBeat: "THREE free THROWS thrill THIR-ty THOUGHT-ful ATH-letes.",
    targetWpm: "85–120",
  },
  {
    id: "tt-16",
    group: "TH Sounds",
    difficulty: "Medium",
    text: "Whether the weather is warm or cold, we will weather the weather.",
    focusSounds: ["th", "w"],
    mouthTip: "Voiced TH (as in 'the', 'this', 'weather'): tongue between teeth + add vocal-cord hum (NOT 'd').",
    commonTrap: "Pronouncing 'weather' as 'vedar' or 'd' — combine soft lip-round W with buzzing tongue-tip TH.",
    slowChunks: ["Whether the weather", "is warm or cold,", "we will weather", "the weather."],
    syllableBeat: "WHETH-er the WEATH-er is warm or cold, we will WEATH-er the WEATH-er.",
    targetWpm: "95–130",
  },
  {
    id: "tt-17",
    group: "TH Sounds",
    difficulty: "Hard",
    text: "Thirty-three thrilling thieves thought they thrilled the throne.",
    focusSounds: ["th", "r"],
    mouthTip: "Separate soft air TH ('thirty/three/thought/throne') from humming voiced TH ('they/the').",
    commonTrap: "Turning 'thirty-three' into 'tirty-tree' or skipping the 's' in 'thieves'.",
    slowChunks: ["Thirty-three", "thrilling thieves", "thought they thrilled", "the throne."],
    syllableBeat: "THIR-ty-three THRILL-ing thieves THOUGHT they thrilled the THRONE.",
    targetWpm: "85–115",
  },
  {
    id: "tt-18",
    group: "TH Sounds",
    difficulty: "Easy",
    text: "These three brothers bathed together in smooth warm water.",
    focusSounds: ["th"],
    mouthTip: "Notice 'these/brothers/bathed/together/smooth' all use voiced buzzing TH; only 'three' is whispery air TH.",
    commonTrap: "Saying 'dese' or 'brudders' instead of placing tongue lightly between front teeth.",
    slowChunks: ["These three brothers", "bathed together", "in smooth warm water."],
    syllableBeat: "THESE three BROTH-ers bathed to-GETH-er in smooth warm WA-ter.",
    targetWpm: "90–125",
  },
  {
    id: "tt-19",
    group: "TH Sounds",
    difficulty: "Medium",
    text: "Think through both paths carefully before choosing this route.",
    focusSounds: ["th"],
    mouthTip: "Hold crisp ending TH on 'both' and 'paths' (never drop the ending air).",
    commonTrap: "Pronouncing 'think' as 'tink' and 'both' as 'boat' — verify tongue tip peeks past teeth.",
    slowChunks: ["Think through", "both paths carefully", "before choosing this route."],
    syllableBeat: "THINK through BOTH paths CARE-ful-ly be-fore CHOOS-ing this route.",
    targetWpm: "95–130",
  },

  // --- R/L & Clusters (5) ---
  {
    id: "tt-20",
    group: "R/L & Clusters",
    difficulty: "Easy",
    text: "Red lorry, yellow lorry, rolling down the narrow lane.",
    focusSounds: ["r", "l"],
    mouthTip: "For English R, curl tongue tip slightly BACK without touching the roof. For L, press tongue tip FIRMLY behind top teeth.",
    commonTrap: "Hard-rolling R like a motor — keep R soft and open, contrasting sharply with tapped L.",
    slowChunks: ["Red lorry,", "yellow lorry,", "rolling down", "the narrow lane."],
    syllableBeat: "RED lor-ry, YEL-low lor-ry, ROLL-ing down the NAR-row lane.",
    targetWpm: "90–130",
  },
  {
    id: "tt-21",
    group: "R/L & Clusters",
    difficulty: "Hard",
    text: "Truly rural routes require really reliable drivers.",
    focusSounds: ["r", "l", "tr"],
    mouthTip: "Slowly glide inside 'rural' ('ROO-ruhl') — do NOT add an extra tongue roll between the two R's.",
    commonTrap: "Slurring 'rural' into 'rule' or 'rular'. Repeat 'ROO-ruhl' 3 times on Rep 1.",
    slowChunks: ["Truly rural", "routes require", "really reliable", "drivers."],
    syllableBeat: "TRU-ly RU-ral routes re-QUIRE REAL-ly re-LI-a-ble DRI-vers.",
    targetWpm: "85–120",
  },
  {
    id: "tt-22",
    group: "R/L & Clusters",
    difficulty: "Medium",
    text: "Unique New York, you know you need unique New York.",
    focusSounds: ["n", "y", "k"],
    mouthTip: "Keep vowel energy crisp: 'yoo-NEEK noo YORK' — end 'unique' with a distinct light K click.",
    commonTrap: "Swapping syllables into 'Yew Nork' or 'unique New Nork' when speeding up on Rep 4–5.",
    slowChunks: ["Unique New York,", "you know you need", "unique New York."],
    syllableBeat: "u-NIQUE New YORK, you KNOW you need u-NIQUE New YORK.",
    targetWpm: "95–135",
  },
  {
    id: "tt-23",
    group: "R/L & Clusters",
    difficulty: "Hard",
    text: "Six sticky skeletons slipped slowly down the steep stairs.",
    focusSounds: ["s", "st", "sl", "sk"],
    mouthTip: "Keep crisp S directly attached to T/L/K with NO added 'is-' vowel in front ('stick', NOT 'is-tick'!).",
    commonTrap: "Inserting an extra 'i' or 'e' before clusters ('es-lip', 'is-teep', 'is-tairs').",
    slowChunks: ["Six sticky skeletons", "slipped slowly", "down the steep stairs."],
    syllableBeat: "SIX STICK-y SKEL-e-tons slipped SLOW-ly down the STEEP stairs.",
    targetWpm: "85–120",
  },
  {
    id: "tt-24",
    group: "R/L & Clusters",
    difficulty: "Medium",
    text: "A proper copper coffee pot pours piping hot coffee.",
    focusSounds: ["p", "k", "f"],
    mouthTip: "Keep P sharp and puffed on 'proper/pot/pours/piping', and continuous airy F on 'coffee'.",
    commonTrap: "Saying 'coppy' or flattening 'proper' into 'prober' — maintain clean syllable bounce.",
    slowChunks: ["A proper copper", "coffee pot", "pours piping", "hot coffee."],
    syllableBeat: "A PROP-er COP-per COF-fee pot pours PI-ping hot COF-fee.",
    targetWpm: "95–130",
  },

  // --- Clarity & Tech (6) ---
  {
    id: "tt-25",
    group: "Clarity & Tech",
    difficulty: "Easy",
    text: "A big black bug bit a big black bear.",
    focusSounds: ["b", "g", "k", "t"],
    mouthTip: "Lightly finish each final consonant ('big', 'black', 'bug', 'bit') without adding an extra '-uh' sound.",
    commonTrap: "Saying 'big-uh' or 'black-uh' OR dropping the final K/G completely.",
    slowChunks: ["A big black bug", "bit a big", "black bear."],
    syllableBeat: "A BIG black BUG bit a BIG black BEAR.",
    targetWpm: "95–135",
  },
  {
    id: "tt-26",
    group: "Clarity & Tech",
    difficulty: "Easy",
    text: "I scream, you scream, we all scream for ice cream.",
    focusSounds: ["s", "sk", "kr"],
    mouthTip: "Pause gently between words on 'I / scream' vs blending smoothly on 'ice cream' — hear how stress shifts meaning.",
    commonTrap: "Running 'I scream' and 'ice cream' together identically; stress 'SCREAM' in the first, 'ICE' in the second.",
    slowChunks: ["I scream,", "you scream,", "we all scream", "for ice cream."],
    syllableBeat: "I SCREAM, you SCREAM, we ALL scream for ICE cream.",
    targetWpm: "95–135",
  },
  {
    id: "tt-27",
    group: "Clarity & Tech",
    difficulty: "Medium",
    text: "How much wood would a woodchuck chuck if a woodchuck could chuck wood?",
    focusSounds: ["w", "ch", "d"],
    mouthTip: "Remember silent 'l' in 'would' and 'could' (say 'wud' and 'kud', rounded lips, NO 'l' sound!).",
    commonTrap: "Pronouncing 'would' as 'wul-d' — keep lips tightly rounded for W and short clean vowel.",
    slowChunks: ["How much wood", "would a woodchuck chuck", "if a woodchuck", "could chuck wood?"],
    syllableBeat: "How much WOOD would a WOOD-chuck chuck if a WOOD-chuck could chuck WOOD?",
    targetWpm: "95–130",
  },
  {
    id: "tt-28",
    group: "Clarity & Tech",
    difficulty: "Medium",
    text: "Crisp crusts crackle cleanly across fresh crusty bread.",
    focusSounds: ["cr", "cl", "st"],
    mouthTip: "Keep the hard K sound crisp before R/L and clearly pronounce the final '-sp' and '-sts' endings.",
    commonTrap: "Dropping the 's' or 't' in 'crusts' so it sounds like 'crus'.",
    slowChunks: ["Crisp crusts", "crackle cleanly", "across fresh", "crusty bread."],
    syllableBeat: "CRISP crusts CRACK-le CLEAN-ly a-CROSS fresh CRUST-y bread.",
    targetWpm: "90–125",
  },
  {
    id: "tt-29",
    group: "Clarity & Tech",
    difficulty: "Hard",
    text: "Specifically, scalable distributed systems simplify scheduling securely.",
    focusSounds: ["sp", "sk", "s", "t"],
    mouthTip: "Real tech-interview articulation! NO extra 'i' before 'sp'/'sc' — say 'spuh-SIF-ik-lee', 'SKAY-luh-bul', 'DIS-trib-yoo-tid'.",
    commonTrap: "Stressing wrong syllable in 'distributed' (dis-TRIB-yoo-tid, NOT dis-tri-BYOO-tid) or saying 'is-calable'.",
    slowChunks: ["Specifically,", "scalable distributed systems", "simplify scheduling", "securely."],
    syllableBeat: "spe-CIF-i-cal-ly, SCA-la-ble dis-TRIB-u-ted SYS-tems SIM-pli-fy SCHED-ul-ing se-CURE-ly.",
    targetWpm: "85–120",
  },
  {
    id: "tt-30",
    group: "Clarity & Tech",
    difficulty: "Hard",
    text: "Thorough architecture reviews verify reliable performance every sprint.",
    focusSounds: ["th", "r", "v", "sp"],
    mouthTip: "'Thorough' = 'THUR-oh' (not 'thru'). Hit clean V in 'reviews/verify/every' and no extra vowel before 'sprint'.",
    commonTrap: "Mixing up 'thorough' with 'through', or saying 'is-print' and 'werify'.",
    slowChunks: ["Thorough architecture reviews", "verify reliable", "performance every sprint."],
    syllableBeat: "THOR-ough AR-chi-tec-ture re-VIEWS VER-i-fy re-LI-a-ble per-FOR-mance EV-ery sprint.",
    targetWpm: "90–125",
  },
];

export function getTodayDateKey(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function hashDateSeed(dateStr) {
  let h = 2166136261;
  const s = String(dateStr || "2026-01-01");
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministic daily rotation: picks 1 Easy warmup, 1 Medium core, 1 Hard stretch
 * from distinct sound groups whenever possible so each day gives balanced practice.
 */
export function getDailyTwisterSet(dateStr = getTodayDateKey(), count = TWISTER_DAILY_TARGET_QUOTES) {
  const seed = hashDateSeed(dateStr);
  const easy = TONGUE_TWISTERS.filter((t) => t.difficulty === "Easy");
  const medium = TONGUE_TWISTERS.filter((t) => t.difficulty === "Medium");
  const hard = TONGUE_TWISTERS.filter((t) => t.difficulty === "Hard");

  const picks = [];
  const usedIds = new Set();
  const usedGroups = new Set();

  const takeFromPool = (pool, offset) => {
    if (!pool.length) return;
    for (let step = 0; step < pool.length; step += 1) {
      const candidate = pool[(seed + offset + step) % pool.length];
      if (!usedIds.has(candidate.id) && !usedGroups.has(candidate.group)) {
        picks.push(candidate);
        usedIds.add(candidate.id);
        usedGroups.add(candidate.group);
        return;
      }
    }
    for (let step = 0; step < pool.length; step += 1) {
      const candidate = pool[(seed + offset + step) % pool.length];
      if (!usedIds.has(candidate.id)) {
        picks.push(candidate);
        usedIds.add(candidate.id);
        return;
      }
    }
  };

  takeFromPool(easy, 0);
  takeFromPool(medium, 3);
  takeFromPool(hard, 7);

  let extra = 0;
  while (picks.length < Math.min(count, TONGUE_TWISTERS.length) && extra < TONGUE_TWISTERS.length) {
    takeFromPool(TONGUE_TWISTERS, 11 + extra);
    extra += 1;
  }

  return picks.slice(0, count);
}
