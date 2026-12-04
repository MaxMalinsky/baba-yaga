// Story data only. Retold from the Russian tales "Baba Yaga II", "The Firebird"
// and "Vasilisa the Beautiful" (Afanas'ev, trans. Forrester).
//
// Each story has exactly 3 endings: one where you survive, and two deaths.
// Several wrong choices lead to the same death ending; the choice itself
// carries what is specific to it:
//   result: a line of narration shown at the top of the ending
//   why:    "What went wrong", one line
//
// Node shapes:
//   { art, text: [ "narration" | { s: "speakerId", t: "line" } ], choices: [ { t, next, set?, if?, ifNot?, result?, why? } ] }
//   { route: [ { if?, ifNot?, next, result?, why? } ] }      // invisible branch on flags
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

const CLOSINGS = [
  "For you there’s a tale, and for me a cup of ale.",
  "And I was there, I drank mead and beer: it flowed down my mustache, but didn’t go in my mouth.",
  "That’s the whole tale, and no more can be told.",
];

const STORIES = {
  /* ------------------------------------------------------------------ */
  girl: {
    id: "girl",
    name: "The Little Girl",
    tagline: "Sent into the woods on a stepmother’s errand.",
    accent: "#ff5555",
    steps: 9,
    start: "g_start",
    nodes: {
      g_start: {
        art: "cottage",
        text: [
          "Your mother is dead, and your father has married again. Your stepmother hates the sight of you. One morning, while your father is away, she hands you a bundle with a crust of bread and a scrap of ham.",
          { s: "step", t: "Go to my sister in the forest and ask her for a needle and thread, so I can sew you a shirt." },
          "You know her “sister” lives deep in the birch wood, and nobody who goes there talks about it afterwards. But your own aunt, your dead mother’s sister, lives at the edge of the village.",
        ],
        choices: [
          { t: "Stop at your own aunt’s house first", next: "g_aunt" },
          { t: "Do as you’re told and go straight into the forest", next: "g_forest" },
        ],
      },

      g_aunt: {
        art: "cottage",
        text: [
          "Your aunt goes pale when you tell her where you are going. She takes your face in her hands.",
          { s: "aunt", t: "Listen, my dear, and remember. A birch tree will whip at your eyes: tie it back with a ribbon. The gate will squeak and slam: pour oil on its hinges. The dogs will tear at you: throw them bread. The tomcat will scratch at your eyes: give him ham." },
          "She ties a red ribbon in your hair, presses a little flask of oil into your bundle, and sends you off with a kiss.",
        ],
        choices: [{ t: "Thank her and set off into the forest", next: "g_forest", set: "advice" }],
      },

      g_forest: {
        art: "hut",
        text: [
          "You walk and walk. A rider all in white gallops past, and the dawn comes up. A rider all in red flashes by, and the sun rises. By evening a rider all in black thunders past, and the dark falls like a sack over your head.",
          "Then you see it: a fence of bones, with skulls on the posts whose eye sockets begin to glow. Behind it a little hut turns slowly round and round on two scaly chicken legs.",
        ],
        choices: [
          { t: "Say: “Little hut, little hut, turn your back to the woods and your front to me!”", next: "g_gate" },
          {
            t: "Turn around and try to find your way home in the dark", next: "d_g_forest",
            result: "Without the skull-light the dark is total. Branches tear at your sleeves, and somewhere behind you something with many teeth begins to follow.",
            why: "You turned your back on the hut, and the forest is no kinder.",
          },
        ],
      },

      g_gate: {
        art: "gate",
        text: [
          "The hut creaks round to face you. But nothing here wants to let you in. A birch tree beside the path lashes at your eyes. The gate screeches and swings to crush you. Two lean dogs strain at their ropes, snarling.",
        ],
        choices: [
          { t: "Tie back the birch with your ribbon, oil the gate, and throw the dogs your bread", next: "g_inside", set: "gate", if: "advice" },
          { t: "Toss your crust of bread to the hungry dogs and slip past gently", next: "g_inside", set: "gate", ifNot: "advice" },
          { t: "Shove the gate aside, kick at the dogs, and run for the door", next: "g_inside" },
        ],
      },

      g_inside: {
        art: "yaga",
        text: [
          "Inside, Baba Yaga, bony-leg, lies stretched from corner to corner, her nose poking up into the ceiling.",
          { s: "yaga", t: "Hello, my little niece! A needle and thread, is it? Good. Sit down at the loom and weave for me a while." },
          "You sit and weave. Baba Yaga steps out, and through the wall you hear her tell her maidservant:",
          { s: "yaga", t: "Heat the bathhouse and scrub my niece clean. I want her for breakfast." },
        ],
        choices: [
          { t: "Keep weaving, and when the maid passes, give her your handkerchief and beg her to go slowly", next: "g_cat" },
          {
            t: "Call out and ask Baba Yaga why the bath must be so hot", next: "d_g_yaga",
            result: { s: "yaga", t: "Too much knowing makes a girl old before her time, little niece. And it makes a witch hungry." },
            why: "In Baba Yaga’s house, curiosity is dangerous. She doesn’t like being asked things.",
          },
          {
            t: "Jump up and run for the door this instant", next: "d_g_yaga",
            result: "The hut stamps its chicken legs and spins, and the door is suddenly nowhere to be found. A bony hand closes on your collar.",
            why: "Running with no plan and no help gets you nowhere in Baba Yaga’s yard.",
          },
        ],
      },

      g_cat: {
        art: "cat",
        text: [
          "The maid tucks the handkerchief into her sleeve. Then she fetches the water in a sieve, so most of it runs out, and puts on more wood than she lights. It buys you time.",
          "Under the bench a tomcat watches you, thin as a rake, his claws out. His green eyes are fixed on yours. From outside the window comes a creaking voice:",
          { s: "yaga", t: "Are you weaving, little niece? Are you weaving, my dear?" },
        ],
        choices: [
          { t: "Answer “I’m weaving, Auntie!” and hold out your ham to the starving cat", next: "g_escape" },
          {
            t: "Answer “I’m weaving!” and shoo the nasty cat away with your foot", next: "d_g_yaga",
            result: "The tomcat yowls and leaps at your face. Baba Yaga bursts through the door at the noise.",
            why: "Someone who is hungry and kicked has no reason to help you.",
          },
        ],
      },

      g_escape: {
        art: "cat",
        text: [
          "The tomcat gulps down the ham and his eyes go soft.",
          { s: "cat", t: "In all my years she never gave me so much as a bone. Here: take this towel and this comb, and run. When you hear her close behind you, throw down the towel. When she is close again, throw the comb." },
          "He jumps up onto your stool and starts to tangle the threads. You slip out of the door into the night.",
        ],
        choices: [{ t: "Run for the gate", next: "g_gate_route" }],
      },

      g_gate_route: {
        route: [
          { if: "gate", next: "g_chase" },
          {
            next: "d_g_forest",
            result: "The birch lashes your eyes. The gate slams and screeches loud enough to wake the dead. The dogs, still hungry, pin you to the ground.",
            why: "You were cruel to the gate, the dogs and the birch, and now they won’t let you pass.",
          },
        ],
      },

      g_chase: {
        art: "mortar",
        text: [
          "The dogs wag their tails, the gate swings open without a sound, and the birch bows its branches out of your way. They remember your kindness.",
          "You run until your lungs burn. You put your ear to the ground and hear it: the thump of a pestle and the swish of a broom. Baba Yaga is coming in her mortar, and she is close.",
        ],
        choices: [
          { t: "Throw down the towel behind you", next: "g_chase2" },
          {
            t: "Don’t waste the gifts yet, just run faster", next: "d_g_forest",
            result: "No girl can outrun a mortar. The pestle thumps once, twice, and a shadow falls over you like a lid closing on a pot.",
            why: "The cat told you when to throw the towel. You waited too long.",
          },
        ],
      },

      g_chase2: {
        art: "mortar",
        text: [
          "The towel spreads into a river, so wide, so wide! Behind you, Baba Yaga gnashes her iron teeth. She goes home for her bulls, and the bulls drink the river dry.",
          "Soon you hear the pestle again, closer than before. Your heart pounds. You have only the comb left.",
        ],
        choices: [
          { t: "Throw the comb down behind you", next: "w_girl" },
          {
            t: "Hide inside a hollow oak and hold your breath", next: "d_g_forest",
            result: { s: "yaga", t: "Fie, fie! I smell a little girl!" },
            why: "Baba Yaga can smell a Russian soul from miles away, so hiding was hopeless.",
          },
        ],
      },

      w_girl: {
        ending: "win",
        art: "cottage",
        title: "Home Again",
        text: [
          "The comb springs up into a forest so thick and terrible that Baba Yaga gnaws and gnaws at it and can’t get through. Grumbling, she turns her mortar for home.",
          "You run all the way back to your father’s house. He has come home and is asking, “Where on earth is my daughter?” Then you tell him everything: the needle and thread, the aunt who was a Baba Yaga, the cat, the towel, the comb.",
          "Your stepmother is put out of the house, and you and your father go on living, and living well.",
        ],
      },

      d_g_yaga: {
        ending: "death",
        art: "yaga",
        title: "Breakfast for Baba Yaga",
        text: [
          "The bathhouse is hot by morning, and Baba Yaga eats well. When your father finally comes looking, there is one more skull glowing on the fence.",
        ],
      },

      d_g_forest: {
        ending: "death",
        art: "forest",
        title: "Lost in the Black Forest",
        text: [
          "Out in the birch wood at night there is no one to hear you. Whether it is wolves or the thump of a pestle, something catches you, and you never come home again.",
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ */
  prince: {
    id: "prince",
    name: "The Prince",
    tagline: "A thief of golden apples, and a bird made of fire.",
    accent: "#ffff55",
    steps: 10,
    start: "p_start",
    nodes: {
      p_start: {
        art: "apple",
        text: [
          "In a certain kingdom, though not in ours, your father the Tsar has a tree that bears golden apples. Every night one disappears. Your two elder brothers stood guard and fell asleep before midnight.",
          { s: "tsar", t: "You’re very young, my son, and something could frighten you. But go then, and catch this thief." },
          "Near midnight the whole orchard lights up as if the sun had risen. A bird with feathers of flame settles on a branch and reaches for an apple.",
        ],
        choices: [
          { t: "Creep up silently and grab her by the tail", next: "p_feather" },
          { t: "Leap out with your sword drawn, shouting", next: "p_nofeather" },
        ],
      },

      p_feather: {
        art: "feather",
        text: [
          "Your fingers close on burning-bright feathers. The Firebird tears loose and is gone, but one feather stays in your hand. You wrap it in your handkerchief, and in the morning it lights up your father’s whole hall.",
          { s: "tsar", t: "Whichever of you brings me this bird shall have my whole kingdom." },
          "Your brothers ride out, and after much begging your father blesses you and lets you go too.",
        ],
        choices: [{ t: "Saddle your horse and ride out", next: "p_pillar" }],
      },

      p_nofeather: {
        art: "apple",
        text: [
          "The Firebird shrieks and is gone in a shower of sparks, leaving nothing behind but a scorched branch. Still, you saw it, and that is more than your brothers can say.",
          { s: "tsar", t: "Whichever of you brings me this bird shall have my whole kingdom." },
          "Your brothers ride out, and after much begging your father blesses you and lets you go too.",
        ],
        choices: [{ t: "Saddle your horse and ride out", next: "p_pillar" }],
      },

      p_pillar: {
        art: "pillar",
        text: [
          "You ride for a long time or a short time, and come to a stone pillar where three roads meet. Carved on it are the words:",
          { s: "pillar", t: "Ride to the right, and you’ll be killed. Ride to the left, and you’ll go hungry. Take the middle road, and your horse will go hungry." },
        ],
        choices: [
          { t: "Take the right-hand road. A prince doesn’t fear death.", next: "p_hut" },
          { t: "Take the left-hand road. Hunger is better than death.", next: "p_left" },
          { t: "Take the middle road. The horse can manage.", next: "p_middle", set: "weakhorse" },
        ],
      },

      p_left: {
        art: "forest",
        text: [
          "The left road winds through empty country with no berry, no bird, no village. For three days your stomach growls. Your horse, at least, eats its fill of roadside grass. At a bend in the road you see something strange turning among the trees.",
        ],
        choices: [{ t: "Go closer", next: "p_hut" }],
      },

      p_middle: {
        art: "forest",
        text: [
          "The middle road is long and bare of grass. By the third day your horse stumbles, its ribs showing. You lead it on foot until, at a bend in the road, you see something strange turning among the trees.",
        ],
        choices: [{ t: "Go closer", next: "p_hut" }],
      },

      p_hut: {
        art: "hut",
        text: [
          "By the road stands a little house on chicken legs, turning round and round all by itself. Its windows blink at you. The forest around it is very quiet.",
        ],
        choices: [
          { t: "Command it: “Little house, little house! Turn your face to me and your back to the woods!”", next: "p_yaga" },
          {
            t: "Ride on past. Nothing good lives in a house like that.", next: "d_p_yaga",
            result: "Behind you comes a thud, thud, thud. The hut has climbed down off its stump and is running after you on its chicken legs, and its door is open wide.",
            why: "Only Baba Yaga knows the way to the Firebird. A hero must be brave enough to go in.",
          },
        ],
      },

      p_yaga: {
        art: "yaga",
        text: [
          "The house turns its face to you, and you step inside. On the stove lies Baba Yaga, bony-leg, her nose stuck into the ceiling.",
          { s: "yaga", t: "Fie, fie! What is it here that smells of Russian spirit? Who comes into my house uninvited?" },
          "Her iron teeth glint in the firelight. She is waiting to see what you will do.",
        ],
        choices: [
          { t: "Stand tall: “Grandmother, first feed a traveller, give him drink and a bed, and then ask your questions.”", next: "p_morning" },
          {
            t: "Fall to your knees and beg her not to eat you", next: "d_p_yaga",
            result: { s: "yaga", t: "Begging already? Then you’re no hero, only a meal." },
            why: "Baba Yaga has no respect for cowards. You had to be bold.",
          },
          {
            t: "Draw your sword: “Hold your tongue, you old hag, or I’ll cut it out!”", next: "d_p_yaga",
            result: { s: "yaga", t: "Manners, little prince. Your mother should have taught you some." },
            why: "Bold is not the same as rude. You needed to be brave and respectful.",
          },
        ],
      },

      p_morning: {
        art: "yaga",
        text: [
          "Baba Yaga cackles and climbs down.",
          { s: "yaga", t: "Now there’s a young man with proper manners!" },
          "She feeds you, gives you drink, and makes up a bed. In the morning, when you ask about the Firebird, she brings out a ball of thread, a comb, and a brush.",
          { s: "yaga", t: "When they chase you, say to the ball, “Turn into a mountain.” To the comb, “Turn into a forest.” To the brush, “Turn into a fiery river.”" },
        ],
        choices: [
          { t: "Bow low, thank her, and take the gifts", next: "p_advice", set: "gifts" },
          { t: "Wave them away: “A prince needs no witch’s trinkets.”", next: "p_advice" },
        ],
      },

      p_advice: {
        art: "yaga",
        text: [
          { s: "yaga", t: "Then hear this, and remember it. Beyond the stone wall where the lions stand, three cages hang: gold, silver and copper. The Firebird is in the copper one. Don’t take any cage. Open the little door, pull out the bird, and tie her up in your handkerchief." },
          "You ride for three days until you reach the wall. Lions pace before the gate.",
        ],
        choices: [{ t: "Spur your horse to leap the wall", next: "p_wall_route" }],
      },

      p_wall_route: {
        route: [
          {
            if: "weakhorse", next: "d_p_kingdom",
            result: "Your starved horse tries to jump, falls short, and crashes against the stones. The lions are on you before you can rise.",
            why: "On the middle road your horse went hungry, just as the pillar said, and now it can’t jump.",
          },
          { next: "p_cages" },
        ],
      },

      p_cages: {
        art: "cages",
        text: [
          "Your horse gathers itself and sails over the wall. In the moonlit garden three cages hang from a branch: a raven in the golden one, a rook in the silver one, and in the plain copper one, the Firebird, glowing like a coal.",
          "The golden cage is the most beautiful thing you have ever seen. Your father would love it.",
        ],
        choices: [
          { t: "Open the little copper door, lift out the Firebird, and wrap her in your handkerchief", next: "p_flee" },
          {
            t: "Take the magnificent golden cage as well. It will please your father.", next: "d_p_kingdom",
            result: "The moment you lift the golden cage, a thousand little bells ring out. The lions roar and the guards come running.",
            why: "Baba Yaga said: take no cage. Greed set off the alarm.",
          },
        ],
      },

      p_flee: {
        art: "firebird",
        text: [
          "The bird settles into your handkerchief, warm as bread. You leap back over the wall, but as you land the lions catch your scent and roar. Behind you horns blow, and an army comes pouring out of the gate in pursuit.",
        ],
        choices: [{ t: "Gallop for home", next: "p_chase_route" }],
      },

      p_chase_route: {
        route: [
          { if: "gifts", next: "p_chase" },
          {
            next: "d_p_kingdom",
            result: "Your horse is fast, but a whole army is faster. They surround you at the edge of the forest.",
            why: "You refused Baba Yaga’s gifts, and now you have nothing to stop the army.",
          },
        ],
      },

      p_chase: {
        art: "firebird",
        text: [
          "The army is gaining. You can hear the jingle of their harness and the thunder of their hooves. Baba Yaga’s three gifts bump against your side.",
        ],
        choices: [
          { t: "Throw the ball, then the comb, then the brush, speaking the words just as she taught you", next: "w_prince" },
          {
            t: "Turn and fight them all. You have the sword, after all.", next: "d_p_kingdom",
            result: "You fight bravely, and it doesn’t help at all.",
            why: "The witch gave you magic for exactly this moment, and you didn’t use it.",
          },
        ],
      },

      w_prince: {
        ending: "win",
        art: "firebird",
        title: "The Firebird Comes Home",
        text: [
          "The ball becomes a mountain, and they dig through it. The comb becomes a forest, and they chop a road through it. The brush becomes a river of fire, and not one of them can cross it.",
          "You ride home to your father with the Firebird in your arms, and its light fills the palace. The Tsar gives you the whole kingdom, and to this day nobody steals the golden apples.",
        ],
      },

      d_p_yaga: {
        ending: "death",
        art: "yaga",
        title: "Supper for Baba Yaga",
        text: [
          "The oven is lit before you can say another word. Your brothers ride past the hut a week later and never think to look inside.",
        ],
      },

      d_p_kingdom: {
        ending: "death",
        art: "cages",
        title: "Captured in the Firebird’s Kingdom",
        text: [
          "You are dragged before the king of that land and thrown into a dungeon from which no prince has ever returned. The Firebird goes back into its copper cage, and back home the golden apples keep disappearing.",
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ */
  cat: {
    id: "cat",
    name: "The Cat",
    tagline: "Baba Yaga’s starving servant, and a stranger at the door.",
    accent: "#55ff55",
    steps: 6,
    start: "c_start",
    nodes: {
      c_start: {
        art: "cat",
        text: [
          "You are Baba Yaga’s tomcat. You have served her for years, and in all that time she has never given you so much as a bone. Your ribs stick out like the bars of a cage.",
          { s: "yaga", t: "A guest is coming, puss. If she tries to run, scratch her eyes out." },
          "Soon a girl comes up the path. She ties the birch back with a ribbon, oils the screeching gate, and throws bread to the dogs. Baba Yaga sets her at the loom, orders the maid to heat the bathhouse “for breakfast,” and goes out.",
        ],
        choices: [
          { t: "Creep closer and watch the girl", next: "c_ham" },
          { t: "Arch your back and hiss at her, as you were ordered", next: "c_hiss" },
        ],
      },

      c_hiss: {
        art: "girl",
        text: [
          "The girl flinches, but she doesn’t scream. Instead she reaches into her bundle, and the smell that comes out makes your whiskers quiver. Ham. Real ham.",
          { s: "girl", t: "Poor kitty. You’re so thin. Here, have this." },
        ],
        choices: [
          { t: "Take the ham", next: "c_talk" },
          { t: "Knock it out of her hand. You serve Baba Yaga.", next: "d_c_loyal" },
        ],
      },

      c_ham: {
        art: "girl",
        text: [
          "She is weaving with trembling hands, and tears drop onto the threads. Then she notices you, and her face softens. She unwraps a scrap of ham from her bundle.",
          { s: "girl", t: "Poor kitty. You’re so thin. Here, have this." },
        ],
        choices: [
          { t: "Take the ham", next: "c_talk" },
          { t: "Turn your nose up. You serve Baba Yaga.", next: "d_c_loyal" },
        ],
      },

      c_talk: {
        art: "cat",
        text: [
          "You eat it in three gulps. It is the best thing you have ever tasted. The girl strokes your bony back and whispers:",
          { s: "girl", t: "Is there any way to get out of here?" },
          "You know where Baba Yaga keeps a magic towel and a magic comb.",
        ],
        choices: [
          { t: "Fetch the towel and comb and tell her exactly how to use them", next: "c_window" },
          {
            t: "Just tell her: “Run, and run fast.”", next: "d_c_pot",
            result: "The girl runs, but Baba Yaga’s mortar catches her before the first crossroads. Back at the hut, the witch sniffs your whiskers and smells ham.",
            why: "Without the towel and comb, nobody can outrun a mortar and pestle.",
          },
        ],
      },

      c_window: {
        art: "cat",
        text: [
          { s: "cat", t: "When you hear her close, throw down the towel and it will become a river. When she is close again, throw the comb and it will become a forest." },
          "The girl hugs you and slips out of the door. A moment later a shadow passes across the window, and a creaking voice calls:",
          { s: "yaga", t: "Are you weaving, little niece? Are you weaving, my dear?" },
        ],
        choices: [
          { t: "Jump onto the stool, tangle the threads, and croak: “I’m weaving, Auntie! I’m weaving, dear!”", next: "c_rage" },
          {
            t: "Dive under the stove and say nothing at all", next: "d_c_pot",
            result: "When nobody answers, Baba Yaga bursts in at once. The girl hasn’t even reached the birch wood.",
            why: "When nobody answered her, Baba Yaga knew at once. The girl needed more time.",
          },
        ],
      },

      c_rage: {
        art: "yaga",
        text: [
          "It works for a while. Then she asks again, and again, and the third time your voice cracks into a yowl. Baba Yaga storms in, sees the empty stool and the tangled loom, and seizes you by the scruff.",
          { s: "yaga", t: "Why didn’t you scratch her eyes out, you mangy traitor?" },
        ],
        choices: [
          { t: "Look her in the eye: “I’ve served you for years and you never gave me a bone. She gave me ham.”", next: "c_out" },
          {
            t: "Lie: “She tricked me, mistress! I tried to stop her!”", next: "d_c_pot",
            result: { s: "yaga", t: "Tried to stop her, with ham on your breath?" },
            why: "Lying to a witch doesn’t work. She could smell the ham on your breath.",
          },
        ],
      },

      c_out: {
        art: "mortar",
        text: [
          "Baba Yaga has no answer to that. She flings you into a corner and rushes out to beat the dogs, the gate, the birch and the maid. Each one tells her the same thing: “You never gave us anything. She did.”",
          "Shrieking, she leaps into her mortar and pounds off after the girl, sweeping her tracks behind her with a broom. The hut is empty. The gate stands open.",
        ],
        choices: [
          { t: "Slip out through the gate the girl oiled", next: "w_cat" },
          {
            t: "Curl up by the warm stove. Where else would a cat go?", next: "d_c_pot",
            result: "Baba Yaga comes home with an empty mortar and a temper like a burning house. You are the first thing she sees.",
            why: "Your freedom was standing open at the gate, and you didn’t take it.",
          },
        ],
      },

      w_cat: {
        ending: "win",
        art: "gate",
        title: "Nobody’s Servant",
        text: [
          "The gate swings without a squeak. The dogs, licking crumbs from their muzzles, let you pass. The birch, its branches tied back with a red ribbon, bows as you go by.",
          "Far away you hear a river roaring, and later the crack of a forest springing up. The girl is using your gifts. At dawn you find her on her father’s doorstep, and she scoops you up with a cry of joy.",
          "From that day you sleep by a stove that belongs to no witch, and every night there is a bowl of milk and, sometimes, a little ham.",
        ],
      },

      d_c_pot: {
        ending: "death",
        art: "yaga",
        title: "Into the Pot",
        text: [
          "Baba Yaga’s eyes go narrow, and her iron teeth click.",
          { s: "yaga", t: "Bought for a scrap of pork, were you? Into the pot with you." },
        ],
      },

      d_c_loyal: {
        ending: "death",
        art: "cat",
        title: "Loyal to the End",
        why: "Baba Yaga never rewards loyalty. You turned away the only kindness you were ever offered.",
        text: [
          "The girl weeps over the loom until the bathhouse is ready. That night Baba Yaga eats well. She throws you nothing, not even a bone.",
          "The winters are long in the birch wood. One of them, the thin grey tomcat simply doesn’t wake up.",
        ],
      },
    },
  },
};
