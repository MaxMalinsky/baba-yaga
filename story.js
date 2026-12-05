// ROUGH DRAFT stories: very simple versions that follow the project outline.
// Each story: about 5-6 choices, 3 endings (1 survive, 2 deaths).
//
// Node shapes:
//   { art, text: [ "narration" | { s: "speakerId", t: "line" } ], choices: [ { t, next, result?, why? } ] }
//   { ending: "win" | "death", title, art, text: [...], why? }

const SPEAKERS = {
  yaga: { name: "Baba Yaga", cls: "sp-yaga" },
  maid: { name: "The Maid",  cls: "sp-kind" },
  cat:  { name: "The Cat",   cls: "sp-cat" },
  girl: { name: "The Girl",  cls: "sp-kind" },
  tsar: { name: "The Tsar",  cls: "sp-kind" },
};

const CLOSINGS = ["The end."];

const STORIES = {
  /* The Girl: lost in the forest. Obey Baba Yaga and her servants to survive. */
  girl: {
    id: "girl",
    name: "The Little Girl",
    tagline: "A girl lost in the forest.",
    accent: "#fff",
    steps: 6,
    start: "g1",
    nodes: {
      g1: {
        art: "hut",
        text: ["You are lost in the forest and find a hut on chicken legs."],
        choices: [
          { t: "Go in", next: "g2" },
          { t: "Turn around", next: "d_g_lost", result: "It gets dark.", why: "You turned around." },
        ],
      },
      g2: {
        art: "yaga",
        text: [{ s: "yaga", t: "Sit down and weave for me." }],
        choices: [
          { t: "Obey and weave", next: "g3" },
          { t: "Refuse", next: "d_g_eaten", result: "She gets angry.", why: "You didn't obey Baba Yaga." },
        ],
      },
      g3: {
        art: "girl",
        text: [{ s: "maid", t: "Feed the cat and he will help you." }],
        choices: [
          { t: "Feed the cat", next: "g4" },
          { t: "Ignore her", next: "d_g_eaten", result: "Nobody helps you.", why: "You didn't listen to the maid." },
        ],
      },
      g4: {
        art: "cat",
        text: [{ s: "cat", t: "Take this towel and comb and run. Throw them if she chases you." }],
        choices: [
          { t: "Take them and run", next: "g5" },
          { t: "Stay", next: "d_g_eaten", result: "Baba Yaga comes back.", why: "You didn't listen to the cat." },
        ],
      },
      g5: {
        art: "mortar",
        text: ["Baba Yaga is chasing you."],
        choices: [
          { t: "Throw the towel", next: "g6" },
          { t: "Keep running", next: "d_g_lost", result: "She catches you.", why: "You didn't use the towel." },
        ],
      },
      g6: {
        art: "mortar",
        text: ["The towel becomes a river, but she is still coming."],
        choices: [
          { t: "Throw the comb", next: "w_girl" },
          { t: "Hide", next: "d_g_lost", result: "She finds you.", why: "You didn't use the comb." },
        ],
      },
      w_girl: { ending: "win", art: "cottage", title: "Made It Home", text: ["The comb becomes a forest and you escape home."] },
      d_g_eaten: { ending: "death", art: "yaga", title: "Eaten by Baba Yaga", text: ["Baba Yaga eats you."] },
      d_g_lost: { ending: "death", art: "forest", title: "Lost in the Forest", text: ["You never get home."] },
    },
  },

  /* The Prince: chases the apple-stealing bird. Be brave and respectful to get help. */
  prince: {
    id: "prince",
    name: "The Prince",
    tagline: "A prince chases a strange bird.",
    accent: "#fff",
    steps: 6,
    start: "p1",
    nodes: {
      p1: {
        art: "apple",
        text: ["A strange bird is stealing golden apples from the palace garden.", { s: "tsar", t: "Son, catch that bird!" }],
        choices: [{ t: "Set off after the bird", next: "p2" }],
      },
      p2: {
        art: "hut",
        text: ["In the woods you find a hut on chicken legs."],
        choices: [
          { t: "Go in", next: "p3" },
          { t: "Ride on", next: "d_p_lost", result: "The woods go on forever.", why: "You didn't go in." },
        ],
      },
      p3: {
        art: "yaga",
        text: [{ s: "yaga", t: "Who dares come into my hut?" }],
        choices: [
          { t: "Bravely and politely ask for help", next: "p4" },
          { t: "Run away scared", next: "d_p_eaten", result: "She grabs you.", why: "You weren't brave." },
          { t: "Insult her", next: "d_p_eaten", result: "She gets angry.", why: "You weren't respectful." },
        ],
      },
      p4: {
        art: "yaga",
        text: [{ s: "yaga", t: "Take this comb. Take the bird but not its cage." }],
        choices: [
          { t: "Thank her and take the comb", next: "p5" },
          { t: "Refuse her help", next: "d_p_lost", result: "You can't find the bird.", why: "You refused her help." },
        ],
      },
      p5: {
        art: "cages",
        text: ["You find the bird in a golden cage."],
        choices: [
          { t: "Take just the bird", next: "p6" },
          { t: "Take the cage too", next: "d_p_lost", result: "Guards catch you.", why: "You took the cage." },
        ],
      },
      p6: {
        art: "firebird",
        text: ["Guards are chasing you."],
        choices: [
          { t: "Throw the comb", next: "w_prince" },
          { t: "Fight them", next: "d_p_lost", result: "There are too many.", why: "You didn't use the comb." },
        ],
      },
      w_prince: { ending: "win", art: "firebird", title: "Caught the Bird", text: ["The comb becomes a forest and you bring the bird home."] },
      d_p_eaten: { ending: "death", art: "yaga", title: "Eaten by Baba Yaga", text: ["Baba Yaga eats you."] },
      d_p_lost: { ending: "death", art: "forest", title: "Never Came Home", text: ["You never make it back to the palace."] },
    },
  },

  /* The Cat: Baba Yaga's hungry servant. Help the stranger escape to win freedom. */
  cat: {
    id: "cat",
    name: "The Cat",
    tagline: "Baba Yaga's hungry cat.",
    accent: "#fff",
    steps: 5,
    start: "c1",
    nodes: {
      c1: {
        art: "cat",
        text: ["You are Baba Yaga's hungry cat. A stranger comes to the hut."],
        choices: [
          { t: "Help the stranger", next: "c2" },
          { t: "Stay loyal to Baba Yaga", next: "d_c_loyal" },
        ],
      },
      c2: {
        art: "girl",
        text: [{ s: "girl", t: "How do I get out of here?" }],
        choices: [
          { t: "Give her a towel and comb", next: "c3" },
          { t: "Tell her to just run", next: "d_c_caught", result: "Baba Yaga catches her, then you.", why: "She had nothing to stop Baba Yaga." },
        ],
      },
      c3: {
        art: "cat",
        text: ["The stranger runs.", { s: "yaga", t: "Is she still weaving?" }],
        choices: [
          { t: "Pretend to be her", next: "c4" },
          { t: "Hide", next: "d_c_caught", result: "Baba Yaga finds out.", why: "You didn't cover for her." },
        ],
      },
      c4: {
        art: "yaga",
        text: [{ s: "yaga", t: "Why did you help her?" }],
        choices: [
          { t: "Tell the truth: you never fed me", next: "c5" },
          { t: "Lie", next: "d_c_caught", result: "She knows you're lying.", why: "You lied." },
        ],
      },
      c5: {
        art: "gate",
        text: ["Baba Yaga leaves to chase the stranger. The gate is open."],
        choices: [
          { t: "Run away", next: "w_cat" },
          { t: "Stay", next: "d_c_caught", result: "She comes back angry.", why: "You stayed." },
        ],
      },
      w_cat: { ending: "win", art: "gate", title: "Free", text: ["You escape and are free."] },
      d_c_caught: { ending: "death", art: "yaga", title: "Caught by Baba Yaga", text: ["Baba Yaga gets you."] },
      d_c_loyal: { ending: "death", art: "cat", title: "Loyal to the End", why: "You stayed loyal to Baba Yaga.", text: ["Baba Yaga never feeds you and you starve."] },
    },
  },
};
