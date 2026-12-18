const MOD_DETAILS = {
    // Galvanized Mods
    'galv-chamber': {
        name: 'Galvanized Chamber',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+80% Multishot. On Kill: +30% Multishot for 20s. Stacks up to 5x (+230% total Multishot).',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 20 Vitus Essence.'
    },
    'galv-hell': {
        name: 'Galvanized Hell',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+110% Multishot. On Kill: +30% Multishot for 20s. Stacks up to 4x (+230% total Multishot).',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 20 Vitus Essence.'
    },
    'galv-diffusion': {
        name: 'Galvanized Diffusion',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+110% Multishot. On Kill: +30% Multishot for 20s. Stacks up to 4x (+230% total Multishot).',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 20 Vitus Essence.'
    },
    'galv-aptitude': {
        name: 'Galvanized Aptitude',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: '+80% Status Chance. On Kill: +40% Direct Damage per Status Type affecting the target for 20s. Stacks up to 2x (+80% per status).',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 20 Vitus Essence.'
    },
    'galv-savvy': {
        name: 'Galvanized Savvy',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: '+80% Status Chance. On Kill: +40% Direct Damage per Status Type affecting the target for 20s. Stacks up to 2x (+80% per status).',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 20 Vitus Essence.'
    },
    'galv-shot': {
        name: 'Galvanized Shot',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: '+80% Status Chance. On Kill: +40% Direct Damage per Status Type affecting the target for 20s. Stacks up to 3x (+120% per status).',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 20 Vitus Essence.'
    },
    'galv-steel': {
        name: 'Galvanized Steel',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+110% Critical Chance (x2 for Heavy Attacks). On Melee Kill: +30% Critical Damage for 20s. Stacks up to 4x (+120% CD).',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 20 Vitus Essence.'
    },
    'galv-elementalist': {
        name: 'Galvanized Elementalist',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+80% Status Damage. On Melee Kill: +30% Status Chance for 20s. Stacks up to 4x (+120% SC).',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 20 Vitus Essence.'
    },

    // Corrupted Warframe Mods
    'corr-blind-rage': {
        name: 'Blind Rage',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+99% Ability Strength, -55% Ability Efficiency.',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys (blueprints in Clan Dojo Orokin Lab).'
    },
    'corr-transient': {
        name: 'Transient Fortitude',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+55% Ability Strength, -27.5% Ability Duration.',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys (blueprints in Clan Dojo Orokin Lab).'
    },
    'corr-narrow': {
        name: 'Narrow Minded',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+99% Ability Duration, -66% Ability Range.',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys (blueprints in Clan Dojo Orokin Lab).'
    },
    'corr-overextended': {
        name: 'Overextended',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Ability Range, -60% Ability Strength.',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys (blueprints in Clan Dojo Orokin Lab).'
    },
    'corr-fleeting': {
        name: 'Fleeting Expertise',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+60% Ability Efficiency, -60% Ability Duration.',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys (blueprints in Clan Dojo Orokin Lab).'
    },
    'corr-catalyzing': {
        name: 'Catalyzing Shields',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 11,
        rank: 'Rank 3 / 3',
        effect: '-80% Max Shields. Sets full Shield Gate invulnerability duration (1.33s) regardless of max shield value.',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys (blueprints in Clan Dojo Orokin Lab).'
    },

    // Corrupted Weapon Mods
    'corr-crit-delay': {
        name: 'Critical Delay',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+200% Critical Chance, -20% Fire Rate (x2 penalty for Bows).',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys.'
    },
    'corr-crit-decel': {
        name: 'Critical Deceleration',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+200% Critical Chance, -20% Fire Rate.',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys.'
    },
    'corr-creeping': {
        name: 'Creeping Bullseye',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+200% Critical Chance, -20% Fire Rate.',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys.'
    },
    'corr-vile-accel': {
        name: 'Vile Acceleration',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+90% Fire Rate (x2 for Bows), -15% Damage.',
        source: 'Deimos Orokin Vaults — run Horend (Capture) with all 4 Dragon Keys.'
    },

    // 60/60 Toxin
    '6060-malignant': {
        name: 'Malignant Force',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Toxin Damage, +60% Status Chance.',
        source: 'Corrupted Vor (guaranteed 1 of 4 Toxin 60/60 mods) in Tier 4 Void missions — Mot (Survival), Aten, Marduk, or Mithra.'
    },
    '6060-toxic-barrage': {
        name: 'Toxic Barrage',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Toxin Damage, +60% Status Chance.',
        source: 'Corrupted Vor (guaranteed 1 of 4 Toxin 60/60 mods) in Tier 4 Void missions — Mot (Survival), Aten, Marduk, or Mithra.'
    },
    '6060-pestilence': {
        name: 'Pistol Pestilence',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Toxin Damage, +60% Status Chance.',
        source: 'Corrupted Vor (guaranteed 1 of 4 Toxin 60/60 mods) in Tier 4 Void missions — Mot (Survival), Aten, Marduk, or Mithra.'
    },
    '6060-virulent': {
        name: 'Virulent Scourge',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Toxin Damage, +60% Status Chance.',
        source: 'Corrupted Vor (guaranteed 1 of 4 Toxin 60/60 mods) in Tier 4 Void missions — Mot (Survival), Aten, Marduk, or Mithra.'
    },

    // 60/60 Heat
    '6060-thermite': {
        name: 'Thermite Rounds',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Heat Damage, +60% Status Chance.',
        source: 'Tier 3 Spy missions (all 3 vaults) — Kappa (Sedna), Oceanum (Pluto), Laomedeia (Neptune), or Rosalind (Uranus).'
    },
    '6060-scattering': {
        name: 'Scattering Inferno',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Heat Damage, +60% Status Chance.',
        source: 'Tier 1 Spy missions (all 3 vaults) — Cambria (Earth), Unda (Venus), Suisei (Mercury), or Arval (Mars).'
    },
    '6060-scorch': {
        name: 'Scorch',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Heat Damage, +60% Status Chance.',
        source: 'Tier 3 Spy missions (all 3 vaults) — Kappa (Sedna), Oceanum (Pluto), Laomedeia (Neptune), or Rosalind (Uranus).'
    },
    '6060-volcanic': {
        name: 'Volcanic Edge',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Heat Damage, +60% Status Chance.',
        source: 'Tier 1 Spy missions (all 3 vaults) — Cambria (Earth), Unda (Venus), Suisei (Mercury), or Arval (Mars).'
    },

    // 60/60 Cold
    '6060-rime': {
        name: 'Rime Rounds',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Cold Damage, +60% Status Chance.',
        source: 'Tier 2 Spy missions (all 3 vaults) — Bode (Ceres), Amalthea (Jupiter), Valac (Europa), or Dione (Saturn).'
    },
    '6060-frigid': {
        name: 'Frigid Blast',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Cold Damage, +60% Status Chance.',
        source: 'Tier 3 Spy missions (all 3 vaults) — Kappa (Sedna), Oceanum (Pluto), Laomedeia (Neptune), or Rosalind (Uranus).'
    },
    '6060-frostbite': {
        name: 'Frostbite',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Cold Damage, +60% Status Chance.',
        source: 'Tier 3 Spy missions (all 3 vaults) — Kappa (Sedna), Oceanum (Pluto), Laomedeia (Neptune), or Rosalind (Uranus).'
    },
    '6060-vicious': {
        name: 'Vicious Frost',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Cold Damage, +60% Status Chance.',
        source: 'Tier 1 Spy missions (all 3 vaults) — Cambria (Earth), Unda (Venus), Suisei (Mercury), or Arval (Mars).'
    },

    // 60/60 Electricity
    '6060-high-voltage': {
        name: 'High Voltage',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Electricity Damage, +60% Status Chance.',
        source: 'Naeglar (Eris) Hive Sabotage — find all 3 Resource Caches (4.5% chance), or buy from Baro Ki\'Teer (300 Ducats + 150k Credits).'
    },
    '6060-shell-shock': {
        name: 'Shell Shock',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Electricity Damage, +60% Status Chance.',
        source: 'Naeglar (Eris) Hive Sabotage — find all 3 Resource Caches (4.5% chance), or buy from Baro Ki\'Teer (300 Ducats + 150k Credits).'
    },
    '6060-jolt': {
        name: 'Jolt',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Electricity Damage, +60% Status Chance.',
        source: 'Baro Ki\'Teer (Void Trader, every 2 weeks) for 300 Ducats + 150,000 Credits, or Player Trading.'
    },
    '6060-voltaic': {
        name: 'Voltaic Strike',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Electricity Damage, +60% Status Chance.',
        source: 'Baro Ki\'Teer (Void Trader, every 2 weeks) for 300 Ducats + 150,000 Credits, or Player Trading.'
    },

    // Nightmare Mods
    'nm-lethal': {
        name: 'Lethal Torrent',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+60% Fire Rate, +60% Multishot.',
        source: 'Rotation C Nightmare Missions (Uranus, Neptune, Pluto, Sedna, Eris, Lua, Kuva Fortress) or Rescue Nightmare (all objectives).'
    },
    'nm-animal': {
        name: 'Animal Instinct',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+30m Loot Radar, +18m Enemy Radar (Primed version: +55m / +33m, 16 drain).',
        source: 'Rotation C Nightmare Missions (Uranus, Neptune, Pluto, Sedna, Eris, Lua, Kuva Fortress). Primed version from Baro Ki\'Teer.'
    },
    'nm-constitution': {
        name: 'Constitution',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 13,
        rank: 'Rank 3 / 3',
        effect: '+40% Faster Knockdown Recovery, +28% Ability Duration.',
        source: 'Rotation C Nightmare Missions (Uranus, Neptune, Pluto, Sedna, Eris, Lua, Kuva Fortress).'
    },
    'nm-blaze': {
        name: 'Blaze',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 3 / 3',
        effect: '+60% Base Damage, +60% Heat Damage.',
        source: 'Rotation A Nightmare Missions (Earth, Venus, Mercury, Mars — 1.01% drop). Often cheaper to trade for with Platinum.'
    },
    'nm-hammer': {
        name: 'Hammer Shot',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 9,
        rank: 'Rank 3 / 3',
        effect: '+60% Critical Damage, +80% Status Chance.',
        source: 'Rotation A Nightmare Missions (Earth, Venus, Mercury, Mars — 1.01% drop). Often cheaper to trade for with Platinum.'
    },

    // Survivability & Utility
    'util-adaptation': {
        name: 'Adaptation',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: 'When Damaged: +10% Resistance to that Damage Type for 20s. Stacks up to 90%.',
        source: 'Arbitration Missions — Rotation A (2%) & Rotation B (2.5%) mission rewards.'
    },
    'util-rolling-guard': {
        name: 'Rolling Guard',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: 'On Dodge: Become invulnerable for 3s and remove all Status Effects. 7s cooldown.',
        source: 'Arbitrations Honors vendor (Arbiters of Hexis room in any Relay) for 20 Vitus Essence.'
    },
    'util-hunter-munitions': {
        name: 'Hunter Munitions',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+30% chance to apply Slash Status on Critical Hit (bypasses armor).',
        source: 'Ghoul Purge Bounties (Konzu in Cetus, Plains of Eidolon) or Hemocyte during Plague Star.'
    },
    'util-condition-overload': {
        name: 'Condition Overload',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 15,
        rank: 'Rank 5 / 5',
        effect: '+80% Melee Damage per Status Type affecting the target.',
        source: 'Cambion Drift (Deimos) enemies — Deimos Carnis, Jugulus, Saxum, and Leaping Thrashers (or Mod Transmutation).'
    },
    'util-augur-secrets': {
        name: 'Augur Secrets',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+24% Ability Strength. Set Bonus: 40% Energy spent on abilities is converted to Shields.',
        source: 'Cetus Bounties (Level 30–50 Tier 4, Konzu — Plains of Eidolon) or Tusk Thumper Doma.'
    },
    'util-augur-message': {
        name: 'Augur Message',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+24% Ability Duration. Set Bonus: 40% Energy spent on abilities is converted to Shields.',
        source: 'Cetus Bounties (Level 10–30 Tier 2, Konzu — Plains of Eidolon) or Tusk Thumper.'
    },

    // Tau Damage (Sensate) Mods — Update 45: Tau
    'tau-sensate-rounds': {
        name: 'Sensate Rounds',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage (Status Vulnerability up to +100% at 10 stacks). Combines with IPS mods: +Impact = Bind (grouping), +Puncture = Marrow (damage redirect), +Slash = Rend (Health/Energy orbs).',
        source: 'Fornax (Tau System) — drops from Drowner & Alliance Clotholyst enemies during Fornax missions/bounties.'
    },
    'tau-sensate-shell': {
        name: 'Sensate Shell',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage on Shotguns. Combines with IPS mods to form Bind (+Impact), Marrow (+Puncture), or Rend (+Slash).',
        source: 'Fornax (Tau System) — drops from Drowner & Alliance Clotholyst enemies during Fornax missions/bounties.'
    },
    'tau-sensate-shot': {
        name: 'Sensate Shot',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage on Pistols/Secondaries. Combines with IPS mods to form Bind (+Impact), Marrow (+Puncture), or Rend (+Slash).',
        source: 'Fornax (Tau System) — drops from Drowner & Alliance Clotholyst enemies during Fornax missions/bounties.'
    },
    'tau-sensate-strike': {
        name: 'Sensate Strike',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage on Melee weapons. Combines with IPS mods to form Bind (+Impact), Marrow (+Puncture), or Rend (+Slash).',
        source: 'Fornax (Tau System) — drops from Drowner & Alliance Clotholyst enemies during Fornax missions/bounties.'
    },
    'tau-sensate-claws': {
        name: 'Sensate Claws',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage on Beast Claws. Top meta companion primer — pair with Slash for Rend (Health/Energy orb fountain) or Impact for Bind (AoE grouping) without using Warframe weapon slots.',
        source: 'Fornax (Tau System) — drops from Drowner & Alliance Clotholyst enemies during Fornax missions/bounties.'
    },

    // Tau Corrosive (Caustic) Mods — Update 45: Tau
    'tau-caustic-induction': {
        name: 'Caustic Induction',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Corrosive Damage, +40% Fire Rate. Grants standalone Corrosive damage in 1 slot without combining Toxin + Electricity.',
        source: 'Perita (Tau System) — drops from Sump Captors, Sump Grenadiers & Sump Cataphracts on Silica (Engineer Defense) or Sandstorm Survival (bring Nekros/Khora).'
    },
    'tau-caustic-fortuity': {
        name: 'Caustic Fortuity',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Corrosive Damage, +40% Critical Chance. Grants standalone Corrosive damage in 1 slot without combining Toxin + Electricity.',
        source: 'Perita (Tau System) — drops from Sump Captors, Sump Grenadiers & Sump Cataphracts on Silica (Engineer Defense) or Sandstorm Survival (bring Nekros/Khora).'
    },
    'tau-caustic-ruinate': {
        name: 'Caustic Ruinate',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Corrosive Damage, +40% Critical Damage. Grants standalone Corrosive damage in 1 slot without combining Toxin + Electricity.',
        source: 'Perita (Tau System) — drops from Sump Captors, Sump Grenadiers & Sump Cataphracts on Silica (Engineer Defense) or Sandstorm Survival (bring Nekros/Khora).'
    },
    'tau-caustic-span': {
        name: 'Caustic Span',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Corrosive Damage, +1 Melee Range. Grants standalone Corrosive damage in 1 slot without combining Toxin + Electricity.',
        source: 'Perita (Tau System) — drops from Sump Captors, Sump Grenadiers & Sump Cataphracts on Silica (Engineer Defense) or Sandstorm Survival (bring Nekros/Khora).'
    },
    'tau-caustic-bloodlust': {
        name: 'Caustic Bloodlust',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Corrosive Damage, +10% Attack Speed on Beast Claws. Grants standalone Corrosive damage in 1 slot for companion priming.',
        source: 'Perita (Tau System) — drops from Sump Captors, Sump Grenadiers & Sump Cataphracts on Silica (Engineer Defense) or Sandstorm Survival (bring Nekros/Khora).'
    },
    'tau-caustic-barillet': {
        name: 'Caustic Barillet',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Corrosive Damage, +40% Ammo Maximum on Archguns. Grants standalone Corrosive damage in 1 slot.',
        source: 'Perita (Tau System) — drops from Sump Captors, Sump Grenadiers & Sump Cataphracts on Silica (Engineer Defense) or Sandstorm Survival (bring Nekros/Khora).'
    },
    'tau-caustic-severity': {
        name: 'Caustic Severity',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Corrosive Damage, +40% Melee Damage on Archmelee weapons. Grants standalone Corrosive damage in 1 slot.',
        source: 'Perita (Tau System) — drops from Sump Captors, Sump Grenadiers & Sump Cataphracts on Silica (Engineer Defense) or Sandstorm Survival (bring Nekros/Khora).'
    }
};
