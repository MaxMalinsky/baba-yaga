// ROUGH DRAFT story text: short placeholder lines, to be fleshed out later.
// Same structure as the full version: 3 endings per story (1 survive, 2 deaths).
//
// Node shapes:
//   { art, text: [ "narration" | { s: "speakerId", t: "line" } ], choices: [ { t, next, set?, if?, ifNot?, result?, why? } ] }
//   { route: [ { if?, ifNot?, next, result?, why? } ] }
//   { ending: "win" | "death", title, art, text: [...] }

const SPEAKERS = {
  yaga:   { name: "Baba Yaga",        cls: "sp-yaga" },
  aunt:   { name: "Your Aunt",        cls: "sp-kind" },
  cat:    { name: "The Tomcat",       cls: "sp-cat" },
  girl:   { name: "The Girl",         cls: "sp-kind" },
  tsar:   { name: "The Tsar",         cls: "sp-kind" },
  step:   { name: "Stepmother",       cls: "sp-yaga" },
  pillar: { name: "The Stone Pillar", cls: "sp-stone" },
};

const CLOSINGS = ["The end."];

const STORIES = {
  /* ------------------------------------------------------------------ */
  girl: {
    id: "girl",
    name: "The Little Girl",
    tagline: "A girl is sent into the woods.",
    accent: "#ff5555",
    steps: 9,
    start: "g_start",
    nodes: {
      g_start: {
        art: "cottage",
        text: ["Your stepmother sends you into the forest to get a needle and thread from her sister."],
        choices: [
          { t: "Visit your aunt first", next: "g_aunt" },
          { t: "Go straight to the forest", next: "g_forest" },
        ],
      },

      g_aunt: {
        art: "cottage",
        text: [{ s: "aunt", t: "Be kind to the birch, the gate, the dogs and the cat." }],
        choices: [{ t: "Go to the forest", next: "g_forest", set: "advice" }],
      },

      g_forest: {
        art: "hut",
        text: ["You find a hut standing on chicken legs."],
        choices: [
          { t: "Tell the hut to turn around", next: "g_gate" },
          {
            t: "Go back home", next: "d_g_forest",
            result: "It gets dark and you get lost.",
            why: "You turned away from the hut.",
          },
        ],
      },

      g_gate: {
        art: "gate",
        text: ["A birch tree, a gate and two dogs block the way."],
        choices: [
          { t: "Use the ribbon, oil and bread", next: "g_inside", set: "gate", if: "advice" },
          { t: "Give the dogs your bread", next: "g_inside", set: "gate", ifNot: "advice" },
          { t: "Push past them", next: "g_inside" },
        ],
      },

      g_inside: {
        art: "yaga",
        text: ["Baba Yaga tells you to weave.", "You hear her say she wants to eat you for breakfast."],
        choices: [
          { t: "Keep weaving and ask the maid for help", next: "g_cat" },
          {
            t: "Ask Baba Yaga why", next: "d_g_yaga",
            result: "She doesn't like questions.",
            why: "You asked too many questions.",
          },
          {
            t: "Run for the door", next: "d_g_yaga",
            result: "The door disappears.",
            why: "You ran without a plan.",
          },
        ],
      },

      g_cat: {
        art: "cat",
        text: ["A hungry cat watches you."],
        choices: [
          { t: "Give the cat your ham", next: "g_escape" },
          {
            t: "Kick the cat away", next: "d_g_yaga",
            result: "The cat yowls and Baba Yaga comes.",
            why: "You were mean to the cat.",
          },
        ],
      },

      g_escape: {
        art: "cat",
        text: [{ s: "cat", t: "Take this towel and comb. Throw them when she chases you." }],
        choices: [{ t: "Run", next: "g_gate_route" }],
      },

      g_gate_route: {
        route: [
          { if: "gate", next: "g_chase" },
          {
            next: "d_g_forest",
            result: "The gate slams and the dogs catch you.",
            why: "You were mean to the gate and dogs.",
          },
        ],
      },

      g_chase: {
        art: "mortar",
        text: ["Baba Yaga is chasing you."],
        choices: [
          { t: "Throw the towel", next: "g_chase2" },
          {
            t: "Just run", next: "d_g_forest",
            result: "She catches you.",
            why: "You didn't use the towel.",
          },
        ],
      },

      g_chase2: {
        art: "mortar",
        text: ["The towel becomes a river, but she gets across."],
        choices: [
          { t: "Throw the comb", next: "w_girl" },
          {
            t: "Hide in a tree", next: "d_g_forest",
            result: "She smells you.",
            why: "You can't hide from Baba Yaga.",
          },
        ],
      },

      w_girl: {
        ending: "win",
        art: "cottage",
        title: "Home Again",
        text: ["The comb becomes a forest and you make it home."],
      },

      d_g_yaga: {
        ending: "death",
        art: "yaga",
        title: "Breakfast for Baba Yaga",
        text: ["Baba Yaga eats you."],
      },

      d_g_forest: {
        ending: "death",
        art: "forest",
        title: "Lost in the Black Forest",
        text: ["You never make it home."],
      },
    },
  },

  /* ------------------------------------------------------------------ */
  prince: {
    id: "prince",
    name: "The Prince",
    tagline: "A prince chases a firebird.",
    accent: "#ffff55",
    steps: 10,
    start: "p_start",
    nodes: {
      p_start: {
        art: "apple",
        text: ["A firebird is stealing your father's golden apples."],
        choices: [
          { t: "Grab its tail", next: "p_feather" },
          { t: "Swing your sword", next: "p_nofeather" },
        ],
      },

      p_feather: {
        art: "feather",
        text: ["You get a feather and set off to find the bird."],
        choices: [{ t: "Ride out", next: "p_pillar" }],
      },

      p_nofeather: {
        art: "apple",
        text: ["The bird gets away, so you set off to find it."],
        choices: [{ t: "Ride out", next: "p_pillar" }],
      },

      p_pillar: {
        art: "pillar",
        text: [{ s: "pillar", t: "Right: danger. Left: you go hungry. Middle: your horse goes hungry." }],
        choices: [
          { t: "Go right", next: "p_hut" },
          { t: "Go left", next: "p_left" },
          { t: "Go middle", next: "p_middle", set: "weakhorse" },
        ],
      },

      p_left: {
        art: "forest",
        text: ["You get hungry but keep going."],
        choices: [{ t: "Keep going", next: "p_hut" }],
      },

      p_middle: {
        art: "forest",
        text: ["Your horse gets weak but you keep going."],
        choices: [{ t: "Keep going", next: "p_hut" }],
      },

      p_hut: {
        art: "hut",
        text: ["You find a hut on chicken legs."],
        choices: [
          { t: "Go inside", next: "p_yaga" },
          {
            t: "Ride past", next: "d_p_yaga",
            result: "The hut chases you.",
            why: "You were scared to go in.",
          },
        ],
      },

      p_yaga: {
        art: "yaga",
        text: [{ s: "yaga", t: "Who are you?" }],
        choices: [
          { t: "Ask her for food and rest", next: "p_morning" },
          {
            t: "Beg her not to eat you", next: "d_p_yaga",
            result: "She thinks you are weak.",
            why: "You weren't brave.",
          },
          {
            t: "Insult her", next: "d_p_yaga",
            result: "She gets angry.",
            why: "You were rude.",
          },
        ],
      },

      p_morning: {
        art: "yaga",
        text: ["She feeds you and offers you three magic gifts."],
        choices: [
          { t: "Take the gifts", next: "p_advice", set: "gifts" },
          { t: "Say no", next: "p_advice" },
        ],
      },

      p_advice: {
        art: "yaga",
        text: [{ s: "yaga", t: "Take the bird, not the cage." }],
        choices: [{ t: "Jump the wall", next: "p_wall_route" }],
      },

      p_wall_route: {
        route: [
          {
            if: "weakhorse", next: "d_p_kingdom",
            result: "Your horse is too weak to jump.",
            why: "You took the middle road.",
          },
          { next: "p_cages" },
        ],
      },

      p_cages: {
        art: "cages",
        text: ["The firebird is in a cage next to a golden cage."],
        choices: [
          { t: "Take just the bird", next: "p_flee" },
          {
            t: "Take the golden cage too", next: "d_p_kingdom",
            result: "Bells ring and guards come.",
            why: "You took the cage.",
          },
        ],
      },

      p_flee: {
        art: "firebird",
        text: ["You get the bird, but an army chases you."],
        choices: [{ t: "Ride home", next: "p_chase_route" }],
      },

      p_chase_route: {
        route: [
          { if: "gifts", next: "p_chase" },
          {
            next: "d_p_kingdom",
            result: "The army catches you.",
            why: "You didn't take the gifts.",
          },
        ],
      },

      p_chase: {
        art: "firebird",
        text: ["The army is getting closer."],
        choices: [
          { t: "Use the gifts", next: "w_prince" },
          {
            t: "Fight them", next: "d_p_kingdom",
            result: "There are too many.",
            why: "You didn't use the gifts.",
          },
        ],
      },

      w_prince: {
        ending: "win",
        art: "firebird",
        title: "The Firebird Comes Home",
        text: ["The gifts stop the army and you bring the bird home."],
      },

      d_p_yaga: {
        ending: "death",
        art: "yaga",
        title: "Supper for Baba Yaga",
        text: ["Baba Yaga eats you."],
      },

      d_p_kingdom: {
        ending: "death",
        art: "cages",
        title: "Captured in the Firebird’s Kingdom",
        text: ["You are thrown in a dungeon."],
      },
    },
  },

  /* ------------------------------------------------------------------ */
  cat: {
    id: "cat",
    name: "The Cat",
    tagline: "Baba Yaga's hungry cat.",
    accent: "#55ff55",
    steps: 6,
    start: "c_start",
    nodes: {
      c_start: {
        art: "cat",
        text: ["You are Baba Yaga's cat and she never feeds you.", "A girl comes to the hut."],
        choices: [
          { t: "Watch her", next: "c_ham" },
          { t: "Hiss at her", next: "c_hiss" },
        ],
      },

      c_hiss: {
        art: "girl",
        text: ["She isn't scared and offers you ham."],
        choices: [
          { t: "Eat the ham", next: "c_talk" },
          { t: "Say no", next: "d_c_loyal" },
        ],
      },

      c_ham: {
        art: "girl",
        text: ["She is sad but offers you ham."],
        choices: [
          { t: "Eat the ham", next: "c_talk" },
          { t: "Say no", next: "d_c_loyal" },
        ],
      },

      c_talk: {
        art: "cat",
        text: [{ s: "girl", t: "How do I get out of here?" }],
        choices: [
          { t: "Give her the towel and comb", next: "c_window" },
          {
            t: "Tell her to run", next: "d_c_pot",
            result: "Baba Yaga catches her and smells ham on you.",
            why: "She had nothing to stop Baba Yaga.",
          },
        ],
      },

      c_window: {
        art: "cat",
        text: ["The girl runs away.", { s: "yaga", t: "Are you weaving, niece?" }],
        choices: [
          { t: "Pretend to be the girl", next: "c_rage" },
          {
            t: "Hide", next: "d_c_pot",
            result: "Baba Yaga comes in right away.",
            why: "The girl needed more time.",
          },
        ],
      },

      c_rage: {
        art: "yaga",
        text: [{ s: "yaga", t: "Why did you let her go?" }],
        choices: [
          { t: "Tell the truth", next: "c_out" },
          {
            t: "Lie", next: "d_c_pot",
            result: "She smells the ham on you.",
            why: "You lied.",
          },
        ],
      },

      c_out: {
        art: "mortar",
        text: ["Baba Yaga leaves to chase the girl and the gate is open."],
        choices: [
          { t: "Leave", next: "w_cat" },
          {
            t: "Stay", next: "d_c_pot",
            result: "Baba Yaga comes back angry.",
            why: "You didn't leave.",
          },
        ],
      },

      w_cat: {
        ending: "win",
        art: "gate",
        title: "Nobody’s Servant",
        text: ["You escape and live with the girl."],
      },

      d_c_pot: {
        ending: "death",
        art: "yaga",
        title: "Into the Pot",
        text: ["Baba Yaga puts you in the pot."],
      },

      d_c_loyal: {
        ending: "death",
        art: "cat",
        title: "Loyal to the End",
        why: "You said no to the only food you were offered.",
        text: ["The girl gets eaten and you starve."],
      },
    },
  },
};
