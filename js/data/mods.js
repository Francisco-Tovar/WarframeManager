const MOD_DETAILS = {
    // Galvanized Mods
    'galv-chamber': {
        name: 'Galvanized Chamber',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+80% Multishot. On Kill: +30% Multishot for 20s. Stacks up to 5x (+230% total Multishot).'
    },
    'galv-hell': {
        name: 'Galvanized Hell',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+110% Multishot. On Kill: +30% Multishot for 20s. Stacks up to 4x (+230% total Multishot).'
    },
    'galv-diffusion': {
        name: 'Galvanized Diffusion',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+110% Multishot. On Kill: +30% Multishot for 20s. Stacks up to 4x (+230% total Multishot).'
    },
    'galv-aptitude': {
        name: 'Galvanized Aptitude',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: '+80% Status Chance. On Kill: +40% Direct Damage per Status Type affecting the target for 20s. Stacks up to 2x (+80% per status).'
    },
    'galv-savvy': {
        name: 'Galvanized Savvy',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: '+80% Status Chance. On Kill: +40% Direct Damage per Status Type affecting the target for 20s. Stacks up to 2x (+80% per status).'
    },
    'galv-shot': {
        name: 'Galvanized Shot',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: '+80% Status Chance. On Kill: +40% Direct Damage per Status Type affecting the target for 20s. Stacks up to 3x (+120% per status).'
    },
    'galv-steel': {
        name: 'Galvanized Steel',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+110% Critical Chance (x2 for Heavy Attacks). On Melee Kill: +30% Critical Damage for 20s. Stacks up to 4x (+120% CD).'
    },
    'galv-elementalist': {
        name: 'Galvanized Elementalist',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 14,
        rank: 'Rank 10 / 10',
        effect: '+80% Status Damage. On Melee Kill: +30% Status Chance for 20s. Stacks up to 4x (+120% SC).'
    },

    // Corrupted Warframe Mods
    'corr-blind-rage': {
        name: 'Blind Rage',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+99% Ability Strength, -55% Ability Efficiency.'
    },
    'corr-transient': {
        name: 'Transient Fortitude',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+55% Ability Strength, -27.5% Ability Duration.'
    },
    'corr-narrow': {
        name: 'Narrow Minded',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 16,
        rank: 'Rank 10 / 10',
        effect: '+99% Ability Duration, -66% Ability Range.'
    },
    'corr-overextended': {
        name: 'Overextended',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Ability Range, -60% Ability Strength.'
    },
    'corr-fleeting': {
        name: 'Fleeting Expertise',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+60% Ability Efficiency, -60% Ability Duration.'
    },
    'corr-catalyzing': {
        name: 'Catalyzing Shields',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 11,
        rank: 'Rank 3 / 3',
        effect: '-80% Max Shields. Sets full Shield Gate invulnerability duration (1.33s) regardless of max shield value.'
    },

    // Corrupted Weapon Mods
    'corr-crit-delay': {
        name: 'Critical Delay',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+200% Critical Chance, -20% Fire Rate (x2 penalty for Bows).'
    },
    'corr-crit-decel': {
        name: 'Critical Deceleration',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+200% Critical Chance, -20% Fire Rate.'
    },
    'corr-creeping': {
        name: 'Creeping Bullseye',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+200% Critical Chance, -20% Fire Rate.'
    },
    'corr-vile-accel': {
        name: 'Vile Acceleration',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+90% Fire Rate (x2 for Bows), -15% Damage.'
    },

    // 60/60 Toxin
    '6060-malignant': {
        name: 'Malignant Force',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Toxin Damage, +60% Status Chance.'
    },
    '6060-toxic-barrage': {
        name: 'Toxic Barrage',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Toxin Damage, +60% Status Chance.'
    },
    '6060-pestilence': {
        name: 'Pistol Pestilence',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Toxin Damage, +60% Status Chance.'
    },
    '6060-virulent': {
        name: 'Virulent Scourge',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Toxin Damage, +60% Status Chance.'
    },

    // 60/60 Heat
    '6060-thermite': {
        name: 'Thermite Rounds',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Heat Damage, +60% Status Chance.'
    },
    '6060-scattering': {
        name: 'Scattering Inferno',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Heat Damage, +60% Status Chance.'
    },
    '6060-scorch': {
        name: 'Scorch',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Heat Damage, +60% Status Chance.'
    },
    '6060-volcanic': {
        name: 'Volcanic Edge',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Heat Damage, +60% Status Chance.'
    },

    // 60/60 Cold
    '6060-rime': {
        name: 'Rime Rounds',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Cold Damage, +60% Status Chance.'
    },
    '6060-frigid': {
        name: 'Frigid Blast',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Cold Damage, +60% Status Chance.'
    },
    '6060-frostbite': {
        name: 'Frostbite',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Cold Damage, +60% Status Chance.'
    },
    '6060-vicious': {
        name: 'Vicious Frost',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Cold Damage, +60% Status Chance.'
    },

    // 60/60 Electricity
    '6060-high-voltage': {
        name: 'High Voltage',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Electricity Damage, +60% Status Chance.'
    },
    '6060-shell-shock': {
        name: 'Shell Shock',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Electricity Damage, +60% Status Chance.'
    },
    '6060-jolt': {
        name: 'Jolt',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Electricity Damage, +60% Status Chance.'
    },
    '6060-voltaic': {
        name: 'Voltaic Strike',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 7,
        rank: 'Rank 3 / 3',
        effect: '+60% Electricity Damage, +60% Status Chance.'
    },

    // Nightmare Mods
    'nm-lethal': {
        name: 'Lethal Torrent',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+60% Fire Rate, +60% Multishot.'
    },
    'nm-animal': {
        name: 'Animal Instinct',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+30m Loot Radar, +18m Enemy Radar (Primed version: +55m / +33m, 16 drain).'
    },
    'nm-constitution': {
        name: 'Constitution',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 13,
        rank: 'Rank 3 / 3',
        effect: '+40% Faster Knockdown Recovery, +28% Ability Duration.'
    },
    'nm-blaze': {
        name: 'Blaze',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 3 / 3',
        effect: '+60% Base Damage, +60% Heat Damage.'
    },
    'nm-hammer': {
        name: 'Hammer Shot',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 9,
        rank: 'Rank 3 / 3',
        effect: '+60% Critical Damage, +80% Status Chance.'
    },

    // Survivability & Utility
    'util-adaptation': {
        name: 'Adaptation',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: 'When Damaged: +10% Resistance to that Damage Type for 20s. Stacks up to 90%.'
    },
    'util-rolling-guard': {
        name: 'Rolling Guard',
        polarity: 'Vazarin (D)',
        symbol: '◆',
        drain: 12,
        rank: 'Rank 10 / 10',
        effect: 'On Dodge: Become invulnerable for 3s and remove all Status Effects. 7s cooldown.'
    },
    'util-hunter-munitions': {
        name: 'Hunter Munitions',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 9,
        rank: 'Rank 5 / 5',
        effect: '+30% chance to apply Slash Status on Critical Hit (bypasses armor).'
    },
    'util-condition-overload': {
        name: 'Condition Overload',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 15,
        rank: 'Rank 5 / 5',
        effect: '+80% Melee Damage per Status Type affecting the target.'
    },
    'util-augur-secrets': {
        name: 'Augur Secrets',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+24% Ability Strength. Set Bonus: 40% Energy spent on abilities is converted to Shields.'
    },
    'util-augur-message': {
        name: 'Augur Message',
        polarity: 'Naramon (—)',
        symbol: '▬',
        drain: 7,
        rank: 'Rank 5 / 5',
        effect: '+24% Ability Duration. Set Bonus: 40% Energy spent on abilities is converted to Shields.'
    },

    // Tau Damage (Sensate) Mods — Update 45: Tau
    'tau-sensate-rounds': {
        name: 'Sensate Rounds',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage (Status Vulnerability up to +100% at 10 stacks). Combines with IPS mods: +Impact = Bind (grouping), +Puncture = Marrow (damage redirect), +Slash = Rend (Health/Energy orbs). Drops from Drowner/Alliance Clotholysts in Fornax.'
    },
    'tau-sensate-shell': {
        name: 'Sensate Shell',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage on Shotguns. Combines with IPS mods to form Bind (+Impact), Marrow (+Puncture), or Rend (+Slash). Drops from Drowner/Alliance Clotholysts in Fornax.'
    },
    'tau-sensate-shot': {
        name: 'Sensate Shot',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage on Pistols/Secondaries. Combines with IPS mods to form Bind (+Impact), Marrow (+Puncture), or Rend (+Slash). Drops from Drowner/Alliance Clotholysts in Fornax.'
    },
    'tau-sensate-strike': {
        name: 'Sensate Strike',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage on Melee weapons. Combines with IPS mods to form Bind (+Impact), Marrow (+Puncture), or Rend (+Slash). Drops from Drowner/Alliance Clotholysts in Fornax.'
    },
    'tau-sensate-claws': {
        name: 'Sensate Claws',
        polarity: 'Madurai (V)',
        symbol: '▲',
        drain: 11,
        rank: 'Rank 5 / 5',
        effect: '+90% Tau Damage on Beast Claws. Top meta companion primer — pair with Slash for Rend (Health/Energy orb fountain) or Impact for Bind (AoE grouping) without using Warframe weapon slots.'
    }
};
