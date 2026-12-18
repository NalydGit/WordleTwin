// ============================================================
// SETTINGS FOR THIS COPY OF THE GAME  (edit freely)
// Everything personal lives in the "custom" folder.
// ============================================================
self.MESSAGES = {
  // --- Identity: CHANGE THESE for every copy so two copies never share saved data ---
  appName: "Twordle",           // shown in the title bar and the home-screen name
  storageKey: "wordle-twin",     // unique per copy, e.g. "wordle-sam"
  cacheName: "wordle-twin-files",         // unique per copy, e.g. "wordle-sam-files"

  // --- Behavior ---
  startupGreeting: "bubble",       // "bubble" (nickname greeting) or "splash" (jokes screen)
  bubbleSeconds: 3,                // how long greeting / win / loss bubbles stay
  definitionSeconds: 3,            // how long a definition stays
  quickWinMax: 3,                  // wins in this many guesses or fewer use quick.txt
  maxHints: 2,                     // hints allowed per puzzle
  completerMin: 3,                 // Word Completer helps after this many letters
  devPeek: true,                  // developer trick: triple-tap the game title to flash the answer for a moment
  devPeekSeconds: 1,               // how long the answer shows
  allowZoom: false,                // false = page cannot be pinch-zoomed or scrolled around; true allows zooming
 
  // --- Reward facts (custom/facts.txt) ---
  rewardsEnabled: true,            // false turns the reward system off
  rewardMode: "streak",            // "streak" = a fact every N wins in a row, "daily" = first win of each day
  rewardEvery: 3,                  // N for "streak" mode (3 = a fact at 3, 6, 9... wins in a row)
  rewardRequiresNoHints: false,    // true = only hint-free wins count (and hint-free streaks)
  rewardImage: "custom/img/reward.jpg",   // picture shown in the reward popup
  rewardTitle: "Pookie Fact - Did you knows:",
  rewardButton: "Nice!",
  factsButton: "Ma facts",         // label of the menu button that lists earned facts

  // --- Hint wording ---
  hintButton: "Imma need a pookie hint",  // label on the menu button
  hintPrefix: "Pookie Hint",              // e.g. "Hint: letter 3 is R"
  noMoreHints: "No more pookie hints. You’ve got this!",

  // --- Pictures (in custom/img) ---
  winImages: 18,                    // how many pictures are in custom/img/win (1.jpg, 2.jpg, ...)
  lossImages: 18,                   // how many pictures are in custom/img/loss
  definitionCat: "custom/img/speaker.jpg",  // picture that "speaks" each definition
  hintCat: "custom/img/hint.jpg",           // picture on the hint button and strip

  // --- Short messages in the stats box ({n} = streak count) ---
  win: [
    "Nailed it!",
    "Brilliant.",
    "Look at you go."
  ],
  lose: [
    "So close. The next one's yours.",
    "Tough word. On to the next."
  ],
  streak: [
    "{n} wins in a row. Keep it going!",
    "A {n}-game streak. Impressive."
  ],

  // --- Only used if startupGreeting is "splash" ---
  greetings: {
    "morning": [
      "Good morning! Five letters stand between you and coffee.",
      "Rise and guess."
    ],
    "afternoon": [
      "Good afternoon! Time for a brain stretch.",
      "Lunch break? Perfect timing."
    ],
    "evening": [
      "Good evening! Let's wind down with some words.",
      "Evening puzzler, welcome back."
    ],
    "night": [
      "Still up? Just one more word.",
      "Late-night letters. Let's go."
    ]
  },
  jokes: [
    "Why did the word go to therapy? It had too many unresolved letters.",
    "I told my vowels a joke. They said it was just A, E, I, O, 'U'.",
    "What's a wordle player's favorite snack? Grape... no, GRAPE. Green, obviously."
  ],
  prompts: []
};
