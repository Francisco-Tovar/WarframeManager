const SYNDICATES_STORAGE_KEY = 'wf_syndicates_v1';
const RANK_STANDING_CAPS = {
    '-2': 44000,
    '-1': 22000,
    '0': 5000,
    '1': 22000,
    '2': 44000,
    '3': 70000,
    '4': 99000,
    '5': 132000
};

const SYNDICATE_GROUPS = [
    {
        title: 'Tau System Syndicates (Update 45)',
        source: 'Fornax (3 Hubs) & Perita (World-Seeder Oasis)',
        items: [
            { id: 'fornax', name: 'Fornax Alliance', loc: 'Tau — Fornax (Lastbloom Lounge, Manifold 90-BF, Elder Rustgarden — R5 unlocks Nataghasa)', minRank: 0, maxRank: 5, defaultRank: 0 },
            { id: 'cleaving-glaive', name: 'Cleaving Glaive', loc: 'Tau — Perita (World-Seeder Oasis — Trade Rare Specimens w/ Catulast)', minRank: 0, maxRank: 5, defaultRank: 0 }
        ]
    },
    {
        title: 'Endgame Hubs & Late-Story Syndicates',
        source: 'Höllvania, Sanctum Anatomica, Zariman & Drifter Camp',
        items: [
            { id: 'hex', name: 'The Hex', loc: 'Höllvania — 1999', minRank: 0, maxRank: 5, defaultRank: 5 },
            { id: 'cavia', name: 'The Cavia', loc: 'Sanctum Anatomica — Deimos', minRank: 0, maxRank: 5, defaultRank: 0 },
            { id: 'holdfasts', name: 'The Holdfasts', loc: 'Chrysalith — Zariman', minRank: 0, maxRank: 5, defaultRank: 0 },
            { id: 'kahls', name: "Kahl's Garrison", loc: "Drifter's Camp (Break Narmer)", minRank: 1, maxRank: 5, defaultRank: 1, noStanding: true }
        ]
    },
    {
        title: 'Open World Syndicates',
        source: 'Cetus, Fortuna & Necralisk',
        items: [
            { id: 'ostron', name: 'Ostron', loc: 'Cetus — Earth', minRank: 0, maxRank: 5, defaultRank: 0 },
            { id: 'quills', name: 'The Quills', loc: 'Cetus — Onkko', minRank: 0, maxRank: 5, defaultRank: 0 },
            { id: 'solaris', name: 'Solaris United', loc: 'Fortuna — Venus', minRank: 0, maxRank: 5, defaultRank: 0 },
            { id: 'vox', name: 'Vox Solaris', loc: 'Fortuna — Little Duck', minRank: 0, maxRank: 5, defaultRank: 0 },
            { id: 'ventkids', name: 'Ventkids', loc: 'Fortuna — Orb Vallis (K-Drive Races)', minRank: 0, maxRank: 5, defaultRank: 0 },
            { id: 'entrati', name: 'Entrati', loc: 'Necralisk — Deimos', minRank: 0, maxRank: 5, defaultRank: 0 },
            { id: 'necraloid', name: 'Necraloid', loc: 'Necralisk — Loid', minRank: 0, maxRank: 3, defaultRank: 0 }
        ]
    },
    {
        title: 'Primary Relay Syndicates',
        source: 'Pledge Standing & Medallions (Rank -2 to 5)',
        items: [
            { id: 'steel-meridian', name: 'Steel Meridian', loc: 'Relay — Allied: Red Veil', minRank: -2, maxRank: 5, defaultRank: 0, isRelay: true },
            { id: 'arbiters', name: 'Arbiters of Hexis', loc: 'Relay — Allied: Cephalon Suda', minRank: -2, maxRank: 5, defaultRank: 0, isRelay: true },
            { id: 'suda', name: 'Cephalon Suda', loc: 'Relay — Allied: Arbiters of Hexis', minRank: -2, maxRank: 5, defaultRank: 0, isRelay: true },
            { id: 'perrin', name: 'The Perrin Sequence', loc: 'Relay — Allied: New Loka', minRank: -2, maxRank: 5, defaultRank: 0, isRelay: true },
            { id: 'red-veil', name: 'Red Veil', loc: 'Relay — Allied: Steel Meridian', minRank: -2, maxRank: 5, defaultRank: 0, isRelay: true },
            { id: 'new-loka', name: 'New Loka', loc: 'Relay — Allied: The Perrin Sequence', minRank: -2, maxRank: 5, defaultRank: 0, isRelay: true }
        ]
    },
    {
        title: 'Neutral Syndicates',
        source: 'Daily Synthesis Target',
        items: [
            { id: 'simaris', name: 'Cephalon Simaris', loc: 'Sanctuary — Any Relay', noRank: true, fixedCap: 125000 }
        ]
    }
];

const ALL_SYNDICATES = SYNDICATE_GROUPS.flatMap(g => g.items);
