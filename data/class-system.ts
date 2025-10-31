const classSystemData = [
  {
    id: "shadow_mancer",
    name: "Shadowmancer",
    summary:
      "Masters of the unseen, they command legions of shadows bound by ancient oaths. The darker the night, the greater their dominion.",
    title: "Bearer of the Night",
    clan: "Umbral Order",
    element: "Darkness",
    alignment: "Chaotic Neutral",
    power_scale: 95,
    blessing:
      "Command the souls of the fallen and turn darkness into your weapon.",
    curse:
      "Each summon drains your essence — every ally you raise costs a memory.",
    signature_ability:
      "Eclipse Legion — Summons shadow warriors that fight in your stead.",
    traits: ["Summoning", "Dark control", "Fear", "Soul-binding"],
    sigil: "Obsidian Eye",
    quote: "Light fears what it cannot see — and I am what it fears most.",
  },
  {
    id: "abyss_knight",
    name: "Abyss Knight",
    summary:
      "Warriors who pledged loyalty to the void. Their blades cut through reality itself, fueled by despair and unyielding will.",
    title: "Harbinger of Dread",
    clan: "Ebon Vanguard",
    element: "Void",
    alignment: "Lawful Evil",
    power_scale: 98,
    blessing:
      "Your blade thirsts for chaos — every strike deepens your bond with the abyss.",
    curse: "You can never rest — the abyss always whispers for more blood.",
    signature_ability:
      "Rift Cleaver — A dimensional slash that tears through space and souls.",
    traits: [
      "Swordsmanship",
      "Void mastery",
      "Corruption resistance",
      "Fearless",
    ],
    sigil: "Crescent Rift",
    quote: "To look into the abyss is to find yourself staring back, smiling.",
  },
  {
    id: "arcane_reaver",
    name: "Arcane Reaver",
    summary:
      "They blend blade and spell, weaving destruction with precision. Once scholars, now executioners of mana itself.",
    title: "Magekiller",
    clan: "Runeborn",
    element: "Aether",
    alignment: "Neutral",
    power_scale: 90,
    blessing:
      "You can siphon magical energy from your foes, bending their power into your own.",
    curse:
      "Every spell leaves a scar upon your soul — overuse leads to magical decay.",
    signature_ability:
      "Mana Sever — Disrupts and consumes an enemy's magic mid-cast.",
    traits: ["Mana absorption", "Blade casting", "Runes", "Speed"],
    sigil: "Shattered Rune",
    quote:
      "Magic is not a gift — it’s a weapon, and I’ve mastered both ends of it.",
  },
  {
    id: "relic_keeper",
    name: "Relic Keeper",
    summary:
      "Guardians of forgotten relics and sealed gods. Their existence is a pact between sanity and eternal memory.",
    title: "The Last Archivist",
    clan: "Chronos Hall",
    element: "Time",
    alignment: "True Neutral",
    power_scale: 87,
    blessing:
      "You can glimpse fragments of the past and borrow power from forgotten eras.",
    curse:
      "Each memory stolen ages you in reverse — soon, you’ll forget who you are.",
    signature_ability:
      "Temporal Fracture — Stops time for all but your relics for a brief moment.",
    traits: ["Chronomancy", "Sealing", "Wisdom", "Artifact control"],
    sigil: "Hourglass Halo",
    quote:
      "The past is never gone — I just keep it where no one else can find it.",
  },
  {
    id: "blood_wraith",
    name: "Blood Wraith",
    summary:
      "Once human, now cursed by their thirst for life essence. They wield their own blood as both weapon and armor.",
    title: "Crimson Saint",
    clan: "Sanguine Veil",
    element: "Blood",
    alignment: "Chaotic Evil",
    power_scale: 92,
    blessing: "Your wounds are power — pain only strengthens your resolve.",
    curse:
      "You crave the vitality of others. Without it, you wither into madness.",
    signature_ability:
      "Hemorrhage — Erupts an enemy’s blood into spectral blades.",
    traits: ["Life steal", "Regeneration", "Sacrifice", "Rage"],
    sigil: "Crimson Tear",
    quote:
      "My heart stopped beating long ago — yet it never stopped hungering.",
  },
  {
    id: "soul_forger",
    name: "Soul Forger",
    summary:
      "Blacksmiths of gods and executioners of demons, their hammers echo with the screams of what they’ve bound into steel.",
    title: "Warden of the Forge",
    clan: "Eidolon Forge",
    element: "Fire + Metal",
    alignment: "Lawful Neutral",
    power_scale: 89,
    blessing:
      "Your creations hold the will of souls — weapons that remember their past wielders.",
    curse:
      "Every masterpiece you forge binds you closer to the infernal forge.",
    signature_ability: "Soul Temper — Imbue a weapon with a spirit’s essence.",
    traits: ["Crafting", "Runesmithing", "Fire control", "Spirit forging"],
    sigil: "Burning Anvil",
    quote: "Each strike of my hammer births a legend — or a curse.",
  },
  {
    id: "veil_dancer",
    name: "Veil Dancer",
    summary:
      "They move like whispers and kill like shadows. A fusion of assassin grace and occult artistry.",
    title: "The Silent Waltz",
    clan: "Eclipsed Fang",
    element: "Mist",
    alignment: "Chaotic Neutral",
    power_scale: 86,
    blessing: "You can blur the line between physical and ethereal form.",
    curse: "Stay too long in the mist and you’ll forget what you were.",
    signature_ability:
      "Phantom Waltz — Vanish mid-motion, reappearing behind your foe.",
    traits: ["Stealth", "Speed", "Illusions", "Dual blades"],
    sigil: "Silver Mask",
    quote: "If they saw me coming, they were already dead.",
  },
  {
    id: "grave_seer",
    name: "Grave Seer",
    summary:
      "Prophets of decay, who read the future in bones and command legions of forgotten souls.",
    title: "Oracle of Rot",
    clan: "Necroveil",
    element: "Death",
    alignment: "Neutral Evil",
    power_scale: 94,
    blessing:
      "You can commune with death itself — it whispers secrets mortals cannot bear.",
    curse: "The longer you listen, the less human you remain.",
    signature_ability: "Mortis Vision — Foresee death and twist its path.",
    traits: ["Divination", "Necromancy", "Corruption", "Dark rituals"],
    sigil: "Skull Halo",
    quote: "I do not predict death — I invite it.",
  },
  {
    id: "divine_revenant",
    name: "Divine Revenant",
    summary:
      "A being reborn by celestial wrath, half divine, half damned. A walking contradiction of light and ruin.",
    title: "The Forsaken Light",
    clan: "Celestine Exiles",
    element: "Light",
    alignment: "Chaotic Good",
    power_scale: 97,
    blessing: "You wield the light of a fallen god — pure, blinding, vengeful.",
    curse: "The divine burns you from within; each victory shortens your time.",
    signature_ability:
      "Solar Judgement — Burn everything impure in divine fire.",
    traits: ["Radiance", "Holy magic", "Vengeance", "Sacrifice"],
    sigil: "Broken Halo",
    quote: "Even gods can bleed — and I’m the reason why.",
  },
  {
    id: "plague_monarch",
    name: "Plague Monarch",
    summary:
      "Sovereign of rot and pestilence, the air itself decays at their will. They rule the diseased and the forgotten.",
    title: "Crown of Blight",
    clan: "Mireborn Court",
    element: "Decay",
    alignment: "Chaotic Evil",
    power_scale: 93,
    blessing:
      "You are immune to corruption and can spread plague with your breath.",
    curse: "Everything you touch dies — slowly and painfully.",
    signature_ability:
      "Rot Sovereignty — Infects the battlefield with a living miasma.",
    traits: ["Corruption", "Disease", "Poison", "Dominance"],
    sigil: "Crowned Skull",
    quote: "I am the breath that ends all things.",
  },
  {
    id: "chrono_warden",
    name: "Chrono Warden",
    summary:
      "Keepers of time’s flow, they enforce fate’s order and erase those who disturb the timeline.",
    title: "Temporal Enforcer",
    clan: "Hour Sanctum",
    element: "Time",
    alignment: "Lawful Neutral",
    power_scale: 91,
    blessing: "You can rewind brief moments in time to alter outcomes.",
    curse:
      "Every reversal fractures your lifespan — one day, you'll vanish entirely.",
    signature_ability: "Chrono Reversal — Undo a fatal event for 5 seconds.",
    traits: ["Time rewind", "Precision", "Temporal mastery", "Discipline"],
    sigil: "Fractured Clock",
    quote: "I do not fight for victory — I fight for balance.",
  },
  {
    id: "dream_eater",
    name: "Dream Eater",
    summary:
      "Wanderers between worlds who feast on fear and dreams, bending reality through subconscious will.",
    title: "The Nightmare Weaver",
    clan: "Somnum Cult",
    element: "Mind",
    alignment: "Chaotic Neutral",
    power_scale: 88,
    blessing:
      "You can enter and manipulate dreams, turning thoughts into power.",
    curse: "You risk being trapped within another’s nightmare forever.",
    signature_ability:
      "Lucid Dominion — Bends the victim’s dream to your command.",
    traits: ["Illusion", "Psychic", "Dream control", "Sleep magic"],
    sigil: "Moon Shard",
    quote: "Sleep well — I’ll be waiting where your fears bloom.",
  },
  {
    id: "storm_bringer",
    name: "Storm Bringer",
    summary:
      "Heralds of chaos and thunder, they are living storms — fury incarnate.",
    title: "Tempest Warden",
    clan: "Skyfall Order",
    element: "Lightning",
    alignment: "Chaotic Good",
    power_scale: 89,
    blessing: "Harness the fury of the storm; lightning answers your call.",
    curse: "The storm never leaves you — it rages within your veins.",
    signature_ability:
      "Thunder Reckoning — Call a celestial bolt from the heavens.",
    traits: ["Electricity", "Speed", "Destruction", "Leadership"],
    sigil: "Storm Crest",
    quote: "I don’t follow storms — they follow me.",
  },
  {
    id: "dread_scribe",
    name: "Dread Scribe",
    summary:
      "They write truths so horrific that even gods refuse to read them. Their words reshape reality.",
    title: "Keeper of Forbidden Ink",
    clan: "Inkwell Abyss",
    element: "Knowledge",
    alignment: "Neutral Evil",
    power_scale: 90,
    blessing: "Your words can manifest as physical truth.",
    curse: "Every truth you write costs a fragment of your sanity.",
    signature_ability:
      "Ink Manifest — Summon abominations made of written curses.",
    traits: ["Reality bending", "Knowledge", "Creation", "Madness"],
    sigil: "Black Quill",
    quote: "Ink is blood, and every story is a sin.",
  },
  {
    id: "specter_blade",
    name: "Specter Blade",
    summary:
      "Assassins who merge with their weapon spirits. They strike from nowhere, unseen, unfelt.",
    title: "Phantom of the Blade",
    clan: "Oathless",
    element: "Ethereal Steel",
    alignment: "Neutral",
    power_scale: 88,
    blessing: "You and your weapon share one soul — death moves when you do.",
    curse: "If your weapon breaks, so does your spirit.",
    signature_ability:
      "Silent Execution — Erase all traces of your presence for one strike.",
    traits: ["Precision", "Speed", "Spirit link", "Assassination"],
    sigil: "Echo Edge",
    quote: "To strike unseen is to rewrite destiny.",
  },
  {
    id: "void_oracle",
    name: "Void Oracle",
    summary:
      "Eyes of the cosmos, they see across dimensions and wield knowledge forbidden to gods.",
    title: "Herald of the Beyond",
    clan: "Stellar Veil",
    element: "Cosmic",
    alignment: "True Neutral",
    power_scale: 96,
    blessing:
      "Peer through the fabric of existence and foresee potential futures.",
    curse: "Your visions erode your perception of reality.",
    signature_ability:
      "Event Horizon — Reveal all possibilities within a moment.",
    traits: ["Cosmic insight", "Foresight", "Dimension travel", "Truth-seeing"],
    sigil: "Celestial Eye",
    quote: "I’ve seen the end of all things — and it’s beautiful.",
  },
  {
    id: "iron_templar",
    name: "Iron Templar",
    summary:
      "Forged from pain and duty, these knights are bound to divine law but corrupted by mortal rage.",
    title: "Guardian of Chains",
    clan: "Order of Cinders",
    element: "Steel",
    alignment: "Lawful Good",
    power_scale: 85,
    blessing: "Your body is living metal — unbreakable, unwavering.",
    curse: "You can never remove your armor; your flesh has become your cage.",
    signature_ability:
      "Sanctum Break — Unleash restrained fury in an explosive burst.",
    traits: ["Defense", "Discipline", "Honor", "Endurance"],
    sigil: "Iron Cross",
    quote: "Mercy rusted away long ago.",
  },
  {
    id: "rune_devourer",
    name: "Rune Devourer",
    summary:
      "Hunters of power who consume ancient runes to grow stronger — each symbol a sin absorbed.",
    title: "The Rune Eater",
    clan: "Nullborn",
    element: "Entropy",
    alignment: "Chaotic Evil",
    power_scale: 94,
    blessing: "Absorb enemy magic and transform it into raw energy.",
    curse: "Your hunger is eternal; power devours you as you devour it.",
    signature_ability: "Devour Rune — Steal a spell and make it your own.",
    traits: ["Absorption", "Adaptation", "Madness", "Corruption"],
    sigil: "Shattered Glyph",
    quote: "To consume power is to become it.",
  },
  {
    id: "soul_wanderer",
    name: "Soul Wanderer",
    summary:
      "Travelers who walk between life and death, carrying the voices of countless spirits.",
    title: "Bearer of Echoes",
    clan: "Ethereal Path",
    element: "Spirit",
    alignment: "Neutral Good",
    power_scale: 90,
    blessing: "Speak and command lost souls to guide or guard you.",
    curse: "The spirits never stop whispering — their pain becomes your own.",
    signature_ability:
      "Echo Surge — Channel soul energy for a devastating strike.",
    traits: ["Spirit talk", "Empathy", "Soul manipulation", "Guidance"],
    sigil: "Wraith Sigil",
    quote: "The living forget — I remember for them.",
  },
  {
    id: "nether_architect",
    name: "Nether Architect",
    summary:
      "They shape worlds within the void — creators of labyrinths that devour those who enter.",
    title: "The Maze Maker",
    clan: "Oblivion Crafters",
    element: "Void + Earth",
    alignment: "Neutral Evil",
    power_scale: 92,
    blessing:
      "You can reshape the terrain, bending the world into your design.",
    curse: "Each creation feeds on your life until only the maze remains.",
    signature_ability:
      "Endless Labyrinth — Trap enemies in a shifting void structure.",
    traits: ["Creation", "Spatial manipulation", "Tactics", "Illusion"],
    sigil: "Endless Spiral",
    quote: "You’re not lost — you’ve been designed to be.",
  },
];

export function getClassSystemDataByUserName(userName: string) {
  // Simple hash function to convert string to number
  const normalizedUserName = userName
    .trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  let hash = 0;
  for (let i = 0; i < normalizedUserName.length; i++) {
    const char = normalizedUserName.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }

  // Use absolute value and modulo to get consistent index
  const index = Math.abs(hash) % classSystemData.length;

  return classSystemData[index];
}
