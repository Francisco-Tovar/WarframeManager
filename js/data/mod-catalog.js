// Extended catalog of common Warframe, Weapon, Aura, Exilus, Stance & Companion mods
// used by the Builds tab hover tooltips (supplements MOD_DETAILS from js/data/mods.js).

const BUILD_MOD_CATALOG = {
    // ---- AURAS ----
    'growing power': {
        name: 'Growing Power',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: 'On Status Effect with Weapon: +25% Ability Strength for 6s (Squad Aura).',
        source: 'Knave Specter (Silver Grove Shrine on Earth — requires Nightfall Apothic).'
    },
    'corrosive projection': {
        name: 'Corrosive Projection',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '-18% Enemy Armor (Squad Aura).',
        source: 'Nightwave Cred Offerings (20 Creds, rotating weekly).'
    },
    'brief respite': {
        name: 'Brief Respite',
        polarity: 'Zenurik (=)',
        symbol: '═',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: 'On Ability Cast: Convert 150% of Energy spent to Shields while Overshields are inactive (core Shield Gating aura).',
        source: 'Feyarch Specter (Silver Grove Shrine on Earth — requires Twilight Apothic).'
    },
    'steel charge': {
        name: 'Steel Charge',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+60% Melee Damage (Squad Aura). Grants +18 Mod Capacity in a matching Aura slot.',
        source: 'Nightwave Cred Offerings (20 Creds, rotating weekly).'
    },
    'energy siphon': {
        name: 'Energy Siphon',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+0.6 Energy/sec regeneration (Squad Aura).',
        source: 'Nightwave Cred Offerings (20 Creds, rotating weekly).'
    },
    'combat discipline': {
        name: 'Combat Discipline',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: 'Lose 10 Health on kill; allies gain 20 Health on kill (triggers Arcane Avenger / on-damage effects).',
        source: 'Arbitration Missions (Rotation A/B/C rewards).'
    },
    'swift momentum': {
        name: 'Swift Momentum',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+30% Heavy Attack Wind Up Speed, +6s Melee Combo Duration (Squad Aura).',
        source: 'Arbitration Missions (Rotation A/B rewards).'
    },
    'ready steel': {
        name: 'Ready Steel',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+24 Initial Combo for Squad.',
        source: 'Nightwave Cred Offerings (20 Creds, rotating weekly).'
    },
    'worthy comradery': {
        name: 'Worthy Comradery',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+75% Weak Point Critical Chance (Squad Aura).',
        source: '1999 Höllvania Bounties / The Hex Syndicate.'
    },

    // ---- EXILUS / DRIFT / UTILITY WARFRAME MODS ----
    'primed sure footed': {
        name: 'Primed Sure Footed',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+100% Chance to Resist Knockdown (complete knockdown & stagger immunity).',
        source: 'Daily Tribute Login Milestone (Day 400 / 600 / 900 choice — untradeable).'
    },
    'cunning drift': {
        name: 'Cunning Drift',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+12% Slide, -30% Friction, +15% Ability Range.',
        source: 'Lua — Cunning Test (Halls of Ascension puzzle room).'
    },
    'power drift': {
        name: 'Power Drift',
        polarity: 'Zenurik (=)',
        symbol: '═',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+15% Ability Strength, +30% Chance to Resist Knockdown.',
        source: 'Lua — Power Test (Halls of Ascension puzzle room).'
    },
    'preparation': {
        name: 'Preparation',
        polarity: 'Zenurik (=)',
        symbol: '═',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: '+100% Maximum Energy filled on Spawn.',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 30 Vitus Essence.'
    },
    'mobilize': {
        name: 'Mobilize',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 5,
        rank: 'Rank 3 / 3',
        effect: '+20% Bullet Jump, +20% Aim Glide / Wall Latch Duration.',
        source: 'Uranus / Drekar Grineer enemies or Spy missions.'
    },

    // ---- CORE, PRIMED, UMBRAL & ARCHON WARFRAME MODS ----
    'stretch': {
        name: 'Stretch',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+45% Ability Range.',
        source: 'Common enemy drop (Phorid, Grineer/Corpus troopers, Void containers).'
    },
    'augur reach': {
        name: 'Augur Reach',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+30% Ability Range. Set Bonus: 40% Energy spent on abilities is converted to Shields.',
        source: 'Cetus Bounties (Level 20–40 Tier 3, Konzu — Plains of Eidolon).'
    },
    'augur accord': {
        name: 'Augur Accord',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+70% Shield Capacity. Set Bonus: 40% Energy spent on abilities is converted to Shields.',
        source: 'Cetus Bounties (Level 5–15 Tier 1, Konzu — Plains of Eidolon).'
    },
    'equilibrium': {
        name: 'Equilibrium',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: 'Health pickups give +110% Energy. Energy pickups give +110% Health.',
        source: 'Lephantis Assassination (Magnacidium, Deimos — 100% chance of 1 of 4 drops) or Circuit.'
    },
    'flow': {
        name: 'Flow',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+100% Energy Max.',
        source: 'Void Treasure Room containers, Grineer Butchers, or Tier 3 Survival.'
    },
    'primed flow': {
        name: 'Primed Flow',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+185% Energy Max.',
        source: 'Baro Ki\'Teer (Void Trader, 350 Ducats + 110k Credits) or Player Trading.'
    },
    'continuity': {
        name: 'Continuity',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+30% Ability Duration.',
        source: 'Void Treasure Room containers or Rotation C Defense.'
    },
    'primed continuity': {
        name: 'Primed Continuity',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+55% Ability Duration.',
        source: 'Baro Ki\'Teer (Void Trader, 350 Ducats + 100k Credits) or Player Trading.'
    },
    'intensify': {
        name: 'Intensify',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+30% Ability Strength.',
        source: 'Void containers, Captain Vor, or Tier 1/2 Survival/Defense.'
    },
    'streamline': {
        name: 'Streamline',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+30% Ability Efficiency.',
        source: 'Void containers, Grineer/Corpus missions, or Cetus Bounties.'
    },
    'energy nexus': {
        name: 'Energy Nexus',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: 'Warframe receives +3 Energy/s passive regeneration.',
        source: 'Albrecht\'s Laboratories (Deimos) — drops from Murmur Hollow Vein enemies.'
    },
    'precision intensify': {
        name: 'Precision Intensify',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Ability Strength for your 4th Ability.',
        source: 'Albrecht\'s Laboratories (Deimos) — drops from Murmur Anatomizer / Culverin enemies.'
    },
    'natural talent': {
        name: 'Natural Talent',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 3 / 3',
        effect: '+50% Casting Speed.',
        source: 'Grustrag Three or Interception Missions (Rotation A/C).'
    },
    'vitality': {
        name: 'Vitality',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: '+100% Health.',
        source: 'Common drop across the Star Chart.'
    },
    'steel fiber': {
        name: 'Steel Fiber',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+100% Armor.',
        source: 'Common drop across the Star Chart.'
    },
    'redirection': {
        name: 'Redirection',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+100% Shield Capacity.',
        source: 'Common drop across the Star Chart.'
    },
    'primed redirection': {
        name: 'Primed Redirection',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+180% Shield Capacity.',
        source: 'Baro Ki\'Teer (Void Trader, 350 Ducats + 220k Credits) or Player Trading.'
    },
    'umbral intensify': {
        name: 'Umbral Intensify',
        polarity: 'Umbra (U)',
        symbol: '⏣',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+44% Ability Strength (+55% / +77% with 2 / 3 Umbral Set mods), +11% Tau Resistance.',
        source: 'The Sacrifice Quest (or Cephalon Simaris for 100,000 Standing).'
    },
    'umbral vitality': {
        name: 'Umbral Vitality',
        polarity: 'Umbra (U)',
        symbol: '⏣',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+100% Health (+130% / +180% with 2 / 3 Umbral Set mods), +11% Tau Resistance.',
        source: 'The Sacrifice Quest (or Cephalon Simaris for 100,000 Standing).'
    },
    'umbral fiber': {
        name: 'Umbral Fiber',
        polarity: 'Umbra (U)',
        symbol: '⏣',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+100% Armor (+130% / +180% with 2 / 3 Umbral Set mods), +11% Tau Resistance.',
        source: 'The Sacrifice Quest (or Cephalon Simaris for 100,000 Standing).'
    },
    'archon flow': {
        name: 'Archon Flow',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+185% Energy Max. Enemies killed by Cold Abilities have a 10% chance to drop an Energy Orb (10s cooldown).',
        source: 'Chipper (Kahl\'s Garrison in Drifter\'s Camp) for 40 Stock (Rank 2).'
    },
    'archon stretch': {
        name: 'Archon Stretch',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+45% Ability Range. Abilities that deal Electricity Damage restore +2 Energy/s over 5s.',
        source: 'Chipper (Kahl\'s Garrison in Drifter\'s Camp) for 40 Stock (Rank 2).'
    },
    'archon vitality': {
        name: 'Archon Vitality',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+100% Health. Status Effects from Abilities that deal Heat Damage will be applied twice.',
        source: 'Chipper (Kahl\'s Garrison in Drifter\'s Camp) for 40 Stock (Rank 2).'
    },
    'archon continuity': {
        name: 'Archon Continuity',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+55% Ability Duration. Abilities that inflict a Toxin Status Effect will also apply a Corrosive Status Effect.',
        source: 'Chipper (Kahl\'s Garrison in Drifter\'s Camp) for 40 Stock (Rank 2).'
    },
    'archon intensify': {
        name: 'Archon Intensify',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+30% Ability Strength. Restoring Health with abilities grants +30% Ability Strength for 10s.',
        source: 'Chipper (Kahl\'s Garrison in Drifter\'s Camp) for 40 Stock (Rank 2).'
    },
    'fast deflection': {
        name: 'Fast Deflection',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+90% Shield Recharge, -45% Shield Recharge Delay.',
        source: 'Common drop from Grineer / Corpus enemies.'
    },
    'vigilante vigor': {
        name: 'Vigilante Vigor',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+60% Shield Recharge, -30% Shield Recharge Delay. Set: 5% chance to enhance Primary Critical Hits.',
        source: 'Cetus Bounties (Konzu — Plains of Eidolon).'
    },
    'mesmer shield': {
        name: 'Mesmer Shield',
        polarity: 'Zenurik (=)',
        symbol: '═',
        drain: 9,
        rank: 'Rank 3 / 3',
        effect: 'Revenant Augment: +50% Mesmer Skin Strength and allies within Affinity Range gain up to 5 charges.',
        source: 'Cephalon Suda / The Perrin Sequence (Rank 5, 25,000 Standing).'
    },

    // ---- PRIMARY & SECONDARY WEAPON MODS ----
    'serration': {
        name: 'Serration',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+165% Base Damage (Rifle).',
        source: 'Common drop from Survival/Defense/Spy missions and Grineer Scorpions.'
    },
    'hornet strike': {
        name: 'Hornet Strike',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+220% Base Damage (Pistol).',
        source: 'Survival/Defense Rotation B or Corpus/Infested enemies.'
    },
    'point strike': {
        name: 'Point Strike',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+150% Critical Chance (Rifle).',
        source: 'Common drop across the Star Chart.'
    },
    'vital sense': {
        name: 'Vital Sense',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+120% Critical Damage (Rifle).',
        source: 'Tier 1/2 Survival & Defense, or Corpus Prod Crewmen.'
    },
    'primed shred': {
        name: 'Primed Shred',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+55% Fire Rate (x2 for Bows), +2.2m Punch Through.',
        source: 'Daily Tribute Login Milestone (Day 200 / 400 / 600 / 900 choice — untradeable).'
    },
    'primed cryo rounds': {
        name: 'Primed Cryo Rounds',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+165% Cold Damage (Rifle).',
        source: 'Baro Ki\'Teer (Void Trader, 350 Ducats + 110k Credits) or Player Trading.'
    },
    'primed target cracker': {
        name: 'Primed Target Cracker',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+110% Critical Damage (Pistol).',
        source: 'Baro Ki\'Teer (Void Trader, 400 Ducats + 150k Credits) or Player Trading.'
    },
    'primed pistol gambit': {
        name: 'Primed Pistol Gambit',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: '+187% Critical Chance (Pistol).',
        source: 'Baro Ki\'Teer (Void Trader, 400 Ducats + 220k Credits) or Player Trading.'
    },
    'primed heated charge': {
        name: 'Primed Heated Charge',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+165% Heat Damage (Pistol).',
        source: 'Baro Ki\'Teer (Void Trader, 350 Ducats + 175k Credits) or Player Trading.'
    },
    'primed ravage': {
        name: 'Primed Ravage',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+110% Critical Damage (Shotgun).',
        source: 'Baro Ki\'Teer (Void Trader, 280 Ducats + 100k Credits) or Player Trading.'
    },
    'primed point blank': {
        name: 'Primed Point Blank',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+165% Base Damage (Shotgun).',
        source: 'Baro Ki\'Teer (Void Trader, 300 Ducats + 110k Credits) or Player Trading.'
    },
    'primed charged shell': {
        name: 'Primed Charged Shell',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+165% Electricity Damage (Shotgun).',
        source: 'Baro Ki\'Teer (Void Trader, 350 Ducats + 200k Credits) or Player Trading.'
    },
    'primed chilling grasp': {
        name: 'Primed Chilling Grasp',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+165% Cold Damage (Shotgun).',
        source: 'Baro Ki\'Teer (Void Trader, 350 Ducats + 200k Credits) or Player Trading.'
    },
    'pummel': {
        name: 'Pummel',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+120% Impact Damage (Pistol).',
        source: 'Baro Ki\'Teer (Void Trader, 300 Ducats + 150k Credits) or Eidolon Hydrolyst / Trading.'
    },
    'rifle elementalist': {
        name: 'Rifle Elementalist',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+90% Status Damage, +0.6 Punch Through (Rifle).',
        source: 'Brutus Ascension (Uranus) — Sister of Parvos / Jade Shadows enemies.'
    },
    'pistol elementalist': {
        name: 'Pistol Elementalist',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+90% Status Damage, +60% Reload Speed (Pistol).',
        source: 'Brutus Ascension (Uranus) — Sister of Parvos / Jade Shadows enemies.'
    },
    'shotgun elementalist': {
        name: 'Shotgun Elementalist',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+90% Status Damage, +60% Magazine Capacity (Shotgun).',
        source: 'Brutus Ascension (Uranus) — Sister of Parvos / Jade Shadows enemies.'
    },
    'accelerated isotope': {
        name: 'Accelerated Isotope',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Radiation Damage, +40% Fire Rate (Pistol).',
        source: 'Albrecht\'s Laboratories (Deimos) — Murmur enemies & Bounties.'
    },
    'radiant reload': {
        name: 'Radiant Reload',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Radiation Damage, +40% Reload Speed (Rifle).',
        source: 'Albrecht\'s Laboratories (Deimos) — Murmur enemies & Bounties.'
    },
    'magnetic might': {
        name: 'Magnetic Might',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Magnetic Damage, +40% Critical Damage (Pistol).',
        source: 'Höllvania 1999 Missions (Scaldra / Techrot enemies & Bounties).'
    },
    'magnetic capacity': {
        name: 'Magnetic Capacity',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Magnetic Damage, +40% Magazine Capacity (Rifle).',
        source: 'Höllvania 1999 Missions (Scaldra / Techrot enemies & Bounties).'
    },

    // ---- MELEE MODS ----
    'blood rush': {
        name: 'Blood Rush',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+40% Critical Chance stacks with Combo Multiplier (up to +440% at 12x Combo).',
        source: 'Deimos Necralisk Bounties (Mother, Tier 4) or Lua Spy (Pavlov).'
    },
    'weeping wounds': {
        name: 'Weeping Wounds',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+40% Status Chance stacks with Combo Multiplier (up to +440% at 12x Combo).',
        source: 'Deimos Necralisk Bounties (Mother, Tier 4).'
    },
    'berserker fury': {
        name: 'Berserker Fury',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: 'On Melee Kill: +35% Attack Speed for 10s. Stacks up to 2x (+70% Attack Speed).',
        source: 'Corrupted Ancients (Void) or Infested Ancients.'
    },
    'organ shatter': {
        name: 'Organ Shatter',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+90% Critical Damage (Melee).',
        source: 'Common drop across Star Chart missions.'
    },
    'primed reach': {
        name: 'Primed Reach',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+3 Range (Melee).',
        source: 'Baro Ki\'Teer (Void Trader, 300 Ducats + 220k Credits) or Player Trading.'
    },
    'primed pressure point': {
        name: 'Primed Pressure Point',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+165% Melee Damage.',
        source: 'Baro Ki\'Teer (Void Trader, 385 Ducats + 300k Credits) or Player Trading.'
    },
    'primed fever strike': {
        name: 'Primed Fever Strike',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+165% Toxin Damage (Melee).',
        source: 'Baro Ki\'Teer (Void Trader, 350 Ducats + 200k Credits) or Player Trading.'
    },
    'primed fury': {
        name: 'Primed Fury',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+55% Attack Speed (Melee).',
        source: 'Daily Tribute Login Milestone (Day 200 / 400 / 600 / 900 choice — untradeable).'
    },
    'sacrificial steel': {
        name: 'Sacrificial Steel',
        polarity: 'Umbra (U)',
        symbol: '⏣',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+220% Critical Chance (+275% with Sacrificial Pressure), x2 for Heavy Attacks.',
        source: 'The Sacrifice Quest (or Cephalon Simaris for 100,000 Standing).'
    },
    'quickening': {
        name: 'Quickening',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 3 / 3',
        effect: '+40% Attack Speed, +20% Additional Combo Count Chance.',
        source: 'Dark Sector Survival/Defense (Rotation B/C) or Railjack.'
    },
    "discipline's merit": {
        name: "Discipline's Merit",
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 3 / 3',
        effect: 'Enables Tennokai: Opportunities occur every 4 Melee hits instead of at random.',
        source: 'Albrecht\'s Laboratories (Deimos) — Alchemy (Cambire) Rotation C.'
    },
    "dreamer's wrath": {
        name: "Dreamer's Wrath",
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 3 / 3',
        effect: 'Enables Tennokai: +50% Opportunity Chance, +32% Heavy Attack Critical Damage on Tennokai Attacks.',
        source: 'Albrecht\'s Laboratories (Deimos) — Alchemy (Cambire) Rotation C.'
    },

    // ---- COMPANION / BOND MODS ----
    'tenacious bond': {
        name: 'Tenacious Bond',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: 'Headshot kills reduce Companion Recovery timer by 3s. If Companion Crit Chance > 50%, grants +1.2x Final Critical Damage Multiplier to you.',
        source: 'The Business (Fortuna, Venus — Solaris United Rank 3, 20,000 Standing).'
    },
    'reinforced bond': {
        name: 'Reinforced Bond',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: 'If Companion Max Shields > 1200, grants +60% Fire Rate to you. Reloading restores 150 Overshields to Companion.',
        source: 'The Business (Fortuna, Venus — Solaris United Rank 3, 20,000 Standing).'
    },
    'manifold bond': {
        name: 'Manifold Bond',
        polarity: 'Penjaga (Y)',
        symbol: '✦',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: 'Companion Precept mods apply Status Effects from Companion weapons. Killing enemies with 3+ unique Statuses reduces Companion ability cooldowns by 3s.',
        source: 'Legs (Fortuna, Venus — Solaris United Rank 3, 20,000 Standing).'
    },
    'duplex bond': {
        name: 'Duplex Bond',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: 'Spending 100 Energy spawns a Companion clone (max 3) for 30s; clones have a 50% chance to drop Energy Orbs on kill.',
        source: 'Son (Necralisk, Deimos — Entrati Rank 3, 20,000 Standing).'
    },
    'synth deconstruct': {
        name: 'Synth Deconstruct',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: 'Enemies injured by the Companion have a 25% chance to drop a Health Orb when killed (pairs with Equilibrium).',
        source: 'Orb Vallis Bounties (Eudico, Fortuna — Level 30–50).'
    },
    'fetch': {
        name: 'Fetch',
        polarity: 'Penjaga (Y)',
        symbol: '✦',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '13.5m Loot Vacuum radius for Beast Companions.',
        source: 'Orb Vallis Hyenas or Vallis Bounties.'
    },
    'vacuum': {
        name: 'Vacuum',
        polarity: 'Penjaga (Y)',
        symbol: '✦',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '11.5m Loot Vacuum radius for Sentinels / MOAs.',
        source: 'Included with any Sentinel or drops from Corpus enemies.'
    },
    'bite': {
        name: 'Bite',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+330% Critical Chance, +220% Critical Damage (Beast Claws — triggers Tenacious Bond).',
        source: 'Earth Sabotage (Cervantes — all 3 Resource Caches, 3.67%) or Feral Kubrows / Transmutation.'
    },
    'maul': {
        name: 'Maul',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+330% Melee Damage (Beast Claws).',
        source: 'Feral Kubrows (Earth — E Prime / Mantle).'
    }
};
