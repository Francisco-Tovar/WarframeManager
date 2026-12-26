// Auto-verified Warframe internal /Lotus/... path mappings for AlecaFrame lastData.dat sync
// Covers all 50 Essential Mods, 67 Warframes (+ Prime & Foundry parts), 45 Incarnon Genesis items, and Syndicates.

const ALECA_SYNDICATE_RANK_BOUNDS = {
    "0": {
        "min": 0,
        "max": 5000,
        "cap": 5000
    },
    "1": {
        "min": 5000,
        "max": 27000,
        "cap": 22000
    },
    "2": {
        "min": 27000,
        "max": 71000,
        "cap": 44000
    },
    "3": {
        "min": 71000,
        "max": 141000,
        "cap": 70000
    },
    "4": {
        "min": 141000,
        "max": 240000,
        "cap": 99000
    },
    "5": {
        "min": 240000,
        "max": 372000,
        "cap": 132000
    },
    "-2": {
        "min": -71000,
        "max": -27000,
        "cap": 44000
    },
    "-1": {
        "min": -27000,
        "max": -5000,
        "cap": 22000
    }
};

const ALECA_SYNDICATE_TAG_MAP = {
    "SteelMeridianSyndicate": "steel-meridian",
    "ArbitersSyndicate": "arbiters",
    "CephalonSudaSyndicate": "suda",
    "PerrinSyndicate": "perrin",
    "RedVeilSyndicate": "red-veil",
    "NewLokaSyndicate": "new-loka",
    "CetusSyndicate": "ostron",
    "QuillsSyndicate": "quills",
    "SolarisSyndicate": "solaris",
    "VoxSyndicate": "vox",
    "VentKidsSyndicate": "ventkids",
    "EntratiSyndicate": "entrati",
    "NecraloidSyndicate": "necraloid",
    "ZarimanSyndicate": "holdfasts",
    "KahlSyndicate": "kahls",
    "EntratiLabSyndicate": "cavia",
    "HexSyndicate": "hex",
    "LibrarySyndicate": "simaris",
    "TauFornaxSyndicate": "fornax",
    "FornaxSyndicate": "fornax",
    "TauHighMoonSyndicate": "cleaving-glaive",
    "HighMoonSyndicate": "cleaving-glaive",
    "CleavingGlaiveSyndicate": "cleaving-glaive"
};

const ALECA_DAILY_AFFILIATION_MAP = {
    "DailyAffiliation": "rep-relay-pledge",
    "DailyAffiliationLibrary": "rep-simaris",
    "DailyAffiliationCetus": "rep-ostron",
    "DailyAffiliationQuills": "rep-quills",
    "DailyAffiliationSolaris": "rep-solaris",
    "DailyAffiliationVentkids": "rep-ventkids",
    "DailyAffiliationVox": "rep-vox",
    "DailyAffiliationEntrati": "rep-entrati",
    "DailyAffiliationNecraloid": "rep-necraloid",
    "DailyAffiliationZariman": "rep-holdfasts",
    "DailyAffiliationCavia": "rep-cavia",
    "DailyAffiliationHex": "rep-hex"
};

const ALECA_MOD_MAP = {
    "galv-chamber": [
        "/Lotus/Upgrades/Mods/Rifle/WeaponFireIterationsSPMod"
    ],
    "galv-hell": [
        "/Lotus/Upgrades/Mods/Shotgun/WeaponFireIterationsSPMod"
    ],
    "galv-diffusion": [
        "/Lotus/Upgrades/Mods/Pistol/WeaponFireIterationsSPMod"
    ],
    "galv-aptitude": [
        "/Lotus/Upgrades/Mods/Rifle/WeaponStatusChanceSPMod"
    ],
    "galv-savvy": [
        "/Lotus/Upgrades/Mods/Shotgun/WeaponStatusChanceSPMod"
    ],
    "galv-shot": [
        "/Lotus/Upgrades/Mods/Pistol/WeaponStatusChanceSPMod"
    ],
    "galv-steel": [
        "/Lotus/Upgrades/Mods/Melee/Expert/WeaponCritChanceSPMod"
    ],
    "galv-elementalist": [
        "/Lotus/Upgrades/Mods/Melee/Expert/WeaponMeleeStatusChanceSPMod"
    ],
    "corr-blind-rage": [
        "/Lotus/Upgrades/Mods/Warframe/DualStat/CorruptedPowerEfficiencyWarframe"
    ],
    "corr-transient": [
        "/Lotus/Upgrades/Mods/Warframe/DualStat/CorruptedPowerStrengthPowerDurationWarframe"
    ],
    "corr-narrow": [
        "/Lotus/Upgrades/Mods/Warframe/DualStat/CorruptedDurationRangeWarframe"
    ],
    "corr-overextended": [
        "/Lotus/Upgrades/Mods/Warframe/DualStat/CorruptedRangePowerWarframe"
    ],
    "corr-fleeting": [
        "/Lotus/Upgrades/Mods/Warframe/DualStat/CorruptedEfficiencyDurationWarframe"
    ],
    "corr-catalyzing": [
        "/Lotus/Upgrades/Mods/Warframe/DualStat/FixedShieldAndShieldGatingDuration"
    ],
    "corr-crit-delay": [
        "/Lotus/Upgrades/Mods/Rifle/DualStat/CorruptedCritRateFireRateRifle"
    ],
    "corr-crit-decel": [
        "/Lotus/Upgrades/Mods/Shotgun/DualStat/CorruptedCritChanceFireRateShotgun"
    ],
    "corr-creeping": [
        "/Lotus/Upgrades/Mods/Pistol/DualStat/CorruptedCritChanceFireRatePistol"
    ],
    "corr-vile-accel": [
        "/Lotus/Upgrades/Mods/Rifle/DualStat/CorruptedFireRateDamageRifle"
    ],
    "6060-malignant": [
        "/Lotus/Upgrades/Mods/Rifle/DualStat/PoisonEventRifleMod"
    ],
    "6060-toxic-barrage": [
        "/Lotus/Upgrades/Mods/Shotgun/DualStat/PoisonEventShotgunMod"
    ],
    "6060-pestilence": [
        "/Lotus/Upgrades/Mods/Pistol/DualStat/PoisonEventPistolMod"
    ],
    "6060-virulent": [
        "/Lotus/Upgrades/Mods/Melee/DualStat/PoisonEventMeleeMod"
    ],
    "6060-thermite": [
        "/Lotus/Upgrades/Mods/Rifle/DualStat/FireEventRifleMod"
    ],
    "6060-scattering": [
        "/Lotus/Upgrades/Mods/Shotgun/DualStat/FireEventShotgunMod"
    ],
    "6060-scorch": [
        "/Lotus/Upgrades/Mods/Pistol/DualStat/FireEventPistolMod"
    ],
    "6060-volcanic": [
        "/Lotus/Upgrades/Mods/Melee/DualStat/FireEventMeleeMod"
    ],
    "6060-rime": [
        "/Lotus/Upgrades/Mods/Rifle/DualStat/IceEventRifleMod"
    ],
    "6060-frigid": [
        "/Lotus/Upgrades/Mods/Shotgun/DualStat/IceEventShotgunMod"
    ],
    "6060-frostbite": [
        "/Lotus/Upgrades/Mods/Pistol/DualStat/IceEventPistolMod"
    ],
    "6060-vicious": [
        "/Lotus/Upgrades/Mods/Melee/DualStat/IceEventMeleeMod"
    ],
    "6060-high-voltage": [
        "/Lotus/Upgrades/Mods/Rifle/DualStat/ElectEventRifleMod"
    ],
    "6060-shell-shock": [
        "/Lotus/Upgrades/Mods/Shotgun/DualStat/ElectEventShotgunMod"
    ],
    "6060-jolt": [
        "/Lotus/Upgrades/Mods/Pistol/DualStat/ElectEventPistolMod"
    ],
    "6060-voltaic": [
        "/Lotus/Upgrades/Mods/Melee/DualStat/ElectEventMeleeMod"
    ],
    "nm-lethal": [
        "/Lotus/Upgrades/Mods/Pistol/DualStat/GrinderMod"
    ],
    "nm-animal": [
        "/Lotus/Upgrades/Mods/Sentinel/SentinelLootRadarEnemyRadarMod",
        "/Lotus/Upgrades/Mods/Sentinel/SentinelLootRadarEnemyRadarExpertMod"
    ],
    "nm-constitution": [
        "/Lotus/Upgrades/Mods/Warframe/DualStat/ConstitutionMod"
    ],
    "nm-blaze": [
        "/Lotus/Upgrades/Mods/Shotgun/DualStat/BlazeMod"
    ],
    "nm-hammer": [
        "/Lotus/Upgrades/Mods/Rifle/DualStat/HammerShotMod"
    ],
    "util-adaptation": [
        "/Lotus/Upgrades/Mods/Nemesis/AvatarSentientArmourMod",
        "/Lotus/Upgrades/Mods/Warframe/AvatarResistanceOnDamageMod"
    ],
    "util-rolling-guard": [
        "/Lotus/Upgrades/Mods/Warframe/AvatarInvulnOnRollMod"
    ],
    "util-hunter-munitions": [
        "/Lotus/Upgrades/Mods/Sets/Hunter/PrimaryHunterMunitionsMod"
    ],
    "util-condition-overload": [
        "/Lotus/Upgrades/Mods/Melee/WeaponDamageIfVictimProcActive"
    ],
    "util-augur-secrets": [
        "/Lotus/Upgrades/Mods/Sets/Augur/WarframeAugurSecretsMod"
    ],
    "util-augur-message": [
        "/Lotus/Upgrades/Mods/Sets/Augur/WarframeAugurMessageMod"
    ],
    "tau-sensate-rounds": [
        "/Lotus/Upgrades/Mods/Rifle/WeaponTauDamageMod"
    ],
    "tau-sensate-shell": [
        "/Lotus/Upgrades/Mods/Shotgun/WeaponTauDamageMod"
    ],
    "tau-sensate-shot": [
        "/Lotus/Upgrades/Mods/Pistol/WeaponTauDamageMod"
    ],
    "tau-sensate-strike": [
        "/Lotus/Upgrades/Mods/Melee/WeaponTauDamageMod"
    ],
    "tau-sensate-claws": [
        "/Lotus/Upgrades/Mods/Sentinel/Kubrow/KubrowTauMod"
    ],
    "tau-caustic-induction": [
        "/Lotus/Upgrades/Mods/Rifle/DualStat/CorrosiveFireRateRifleMod"
    ],
    "tau-caustic-fortuity": [
        "/Lotus/Upgrades/Mods/Pistol/DualStat/CorrosiveCritChancePistolMod"
    ],
    "tau-caustic-ruinate": [
        "/Lotus/Upgrades/Mods/Shotgun/DualStat/CorrosiveCritDamageShotgunMod",
        "/Lotus/Upgrades/Mods/Shotgun/DualStat/CorrosiveCriticalDamageShotgunMod"
    ],
    "tau-caustic-span": [
        "/Lotus/Upgrades/Mods/Melee/DualStat/CorrosiveRangeMeleeMod"
    ],
    "tau-caustic-bloodlust": [
        "/Lotus/Upgrades/Mods/Sentinel/Kubrow/DualStat/KubrowCorrosiveEventMeleeMod"
    ],
    "tau-caustic-barillet": [
        "/Lotus/Upgrades/Mods/Archwing/Rifle/ArchwingEventCorrosiveAmmoMaxRifleMod",
        "/Lotus/Upgrades/Mods/Archwing/Rifle/ArchwingEventCorrosiveMaxAmmoRifleMod",
        "/Lotus/Upgrades/Mods/Archwing/Rifle/ArchwingCorrosiveAmmoMaxRifleMod"
    ],
    "tau-caustic-severity": [
        "/Lotus/Upgrades/Mods/Archwing/Melee/ArchwingEventCorrosiveMeleeDamageMeleeMod"
    ]
};

const ALECA_WARFRAME_MAP = {
    "Ash": {
        "base": [
            "/Lotus/Powersuits/Ninja/Ninja"
        ],
        "prime": [
            "/Lotus/Powersuits/Ninja/AshPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/AshBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/AshChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/AshChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/AshHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/AshHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/AshSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/AshSystemsBlueprint"
            ]
        }
    },
    "Atlas": {
        "base": [
            "/Lotus/Powersuits/Brawler/Brawler"
        ],
        "prime": [
            "/Lotus/Powersuits/Brawler/AtlasPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/BrawlerBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/BrawlerChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BrawlerChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/BrawlerHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BrawlerHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/BrawlerSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BrawlerSystemsBlueprint"
            ]
        }
    },
    "Banshee": {
        "base": [
            "/Lotus/Powersuits/Banshee/Banshee"
        ],
        "prime": [
            "/Lotus/Powersuits/Banshee/BansheePrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/BansheeBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/BansheeChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BansheeChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/BansheeHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BansheeHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/BansheeSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BansheeSystemsBlueprint"
            ]
        }
    },
    "Baruuk": {
        "base": [
            "/Lotus/Powersuits/Pacifist/Pacifist"
        ],
        "prime": [
            "/Lotus/Powersuits/Pacifist/BaruukPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/PacifistBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/PacifistChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PacifistChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/PacifistHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PacifistHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/PacifistSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PacifistSystemsBlueprint"
            ]
        }
    },
    "Brysko": {
        "base": [
            "/Lotus/Powersuits/Brysko/Brysko"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/Brysko/BryskoBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/Brysko/BryskoChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/Brysko/BryskoChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/Brysko/BryskoHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/Brysko/BryskoHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/Brysko/BryskoSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/Brysko/BryskoSystemsBlueprint"
            ]
        }
    },
    "Caliban": {
        "base": [
            "/Lotus/Powersuits/Sentient/Sentient"
        ],
        "prime": [
            "/Lotus/Powersuits/Sentient/CalibanPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/SentientBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/SentientChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/SentientChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/SentientHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/SentientHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/SentientSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/SentientSystemsBlueprint"
            ]
        }
    },
    "Chroma": {
        "base": [
            "/Lotus/Powersuits/Dragon/Dragon"
        ],
        "prime": [
            "/Lotus/Powersuits/Dragon/ChromaPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/ChromaBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/ChromaChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ChromaChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/ChromaHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ChromaHelmetBlueprint",
                "/Lotus/Types/Recipes/WarframeRecipes/VOLTHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/VOLTHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/ChromaSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ChromaSystemsBlueprint"
            ]
        }
    },
    "Citrine": {
        "base": [
            "/Lotus/Powersuits/Geode/Geode"
        ],
        "prime": [
            "/Lotus/Powersuits/Geode/CitrinePrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/GeodeBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/GeodeChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GeodeChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/GeodeHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GeodeHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/GeodeSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GeodeSystemsBlueprint"
            ]
        }
    },
    "Cyte-09": {
        "base": [
            "/Lotus/Powersuits/Frumentarius/Frumentarius"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/Cyte09Blueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/Cyte09ChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/Cyte09ChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/Cyte09HelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/Cyte09HelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/Cyte09SystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/Cyte09SystemsBlueprint"
            ]
        }
    },
    "Dagath": {
        "base": [
            "/Lotus/Powersuits/Dagath/Dagath"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/DagathBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/DagathChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/DagathChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/DagathHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/DagathHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/DagathSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/DagathSystemsBlueprint"
            ]
        }
    },
    "Dante": {
        "base": [
            "/Lotus/Powersuits/Pagemaster/Pagemaster"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/PagemasterBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/PagemasterChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PagemasterChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/PagemasterHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PagemasterHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/PagemasterSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PagemasterSystemsBlueprint"
            ]
        }
    },
    "Ember": {
        "base": [
            "/Lotus/Powersuits/Ember/Ember"
        ],
        "prime": [
            "/Lotus/Powersuits/Ember/EmberPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/EmberBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/EmberChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/EmberChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/EmberHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/EmberHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/EmberSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/EmberSystemsBlueprint"
            ]
        }
    },
    "Equinox": {
        "base": [
            "/Lotus/Powersuits/YinYang/YinYang"
        ],
        "prime": [
            "/Lotus/Powersuits/YinYang/EquinoxPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/AnimaAnimusBlueprint"
            ],
            "Day Aspect": [
                "/Lotus/Types/Recipes/WarframeRecipes/AnimusBlueprint",
                "/Lotus/Types/Recipes/WarframeRecipes/AnimusComponent"
            ],
            "Night Aspect": [
                "/Lotus/Types/Recipes/WarframeRecipes/AnimaBlueprint",
                "/Lotus/Types/Recipes/WarframeRecipes/AnimaComponent"
            ],
            "All 8 Sub-BPs": {
                "allOf": [
                    [
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimusBlueprint",
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimusComponent"
                    ],
                    [
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimusHelmetBlueprint",
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimusHelmetComponent"
                    ],
                    [
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimusChassisBlueprint",
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimusChassisComponent"
                    ],
                    [
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimusSystemsBlueprint",
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimusSystemsComponent"
                    ],
                    [
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimaBlueprint",
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimaComponent"
                    ],
                    [
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimaHelmetBlueprint",
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimaHelmetComponent"
                    ],
                    [
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimaChassisBlueprint",
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimaChassisComponent"
                    ],
                    [
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimaSystemsBlueprint",
                        "/Lotus/Types/Recipes/WarframeRecipes/AnimaSystemsComponent"
                    ]
                ]
            }
        }
    },
    "Excalibur": {
        "base": [
            "/Lotus/Powersuits/Excalibur/Excalibur"
        ],
        "prime": [
            "/Lotus/Powersuits/Excalibur/ExcaliburPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/ExcaliburBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/ExcaliburChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ExcaliburChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/ExcaliburHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ExcaliburHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/ExcaliburSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ExcaliburSystemsBlueprint"
            ]
        }
    },
    "Follie": {
        "base": [
            "/Lotus/Powersuits/Inkblot/Inkblot"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/FollieBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/FollieChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/FollieChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/FollieHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/FollieHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/FollieSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/FollieSystemsBlueprint"
            ]
        }
    },
    "Frost": {
        "base": [
            "/Lotus/Powersuits/Frost/Frost"
        ],
        "prime": [
            "/Lotus/Powersuits/Frost/FrostPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/FrostBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/FrostChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/FrostChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/FrostHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/FrostHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/FrostSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/FrostSystemsBlueprint"
            ]
        }
    },
    "Gara": {
        "base": [
            "/Lotus/Powersuits/Glass/Glass"
        ],
        "prime": [
            "/Lotus/Powersuits/Glass/GaraPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/GlassBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/GlassChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GlassChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/GlassHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GlassHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/GlassSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GlassSystemsBlueprint"
            ]
        }
    },
    "Garuda": {
        "base": [
            "/Lotus/Powersuits/Garuda/Garuda"
        ],
        "prime": [
            "/Lotus/Powersuits/Garuda/GarudaPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/GarudaBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/GarudaChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GarudaChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/GarudaHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GarudaHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/GarudaSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GarudaSystemsBlueprint"
            ]
        }
    },
    "Gauss": {
        "base": [
            "/Lotus/Powersuits/Runner/Runner"
        ],
        "prime": [
            "/Lotus/Powersuits/Runner/GaussPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/GaussBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/GaussChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GaussChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/GaussHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GaussHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/GaussSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GaussSystemsBlueprint"
            ]
        }
    },
    "Grendel": {
        "base": [
            "/Lotus/Powersuits/Devourer/Devourer"
        ],
        "prime": [
            "/Lotus/Powersuits/Devourer/GrendelPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/GrendelBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/GrendelChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GrendelChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/GrendelHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GrendelHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/GrendelSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GrendelSystemsBlueprint"
            ]
        }
    },
    "Gyre": {
        "base": [
            "/Lotus/Powersuits/Gyre/Gyre"
        ],
        "prime": [
            "/Lotus/Powersuits/Gyre/GyrePrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/GyreBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/GyreChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GyreChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/GyreHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GyreHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/GyreSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GyreSystemsBlueprint"
            ]
        }
    },
    "Harrow": {
        "base": [
            "/Lotus/Powersuits/Priest/Priest"
        ],
        "prime": [
            "/Lotus/Powersuits/Priest/HarrowPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/PriestBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/PriestChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PriestChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/PriestHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PriestHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/PriestSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PriestSystemsBlueprint"
            ]
        }
    },
    "Hildryn": {
        "base": [
            "/Lotus/Powersuits/IronFrame/IronFrame"
        ],
        "prime": [
            "/Lotus/Powersuits/IronFrame/IronFramePrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/IronframeBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/IronframeChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/IronframeChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/IronframeHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/IronframeHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/IronframeSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/IronframeSystemsBlueprint"
            ]
        }
    },
    "Hydroid": {
        "base": [
            "/Lotus/Powersuits/Pirate/Pirate"
        ],
        "prime": [
            "/Lotus/Powersuits/Pirate/HydroidPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/HydroidBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/HydroidChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/HydroidChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/HydroidHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/HydroidHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/HydroidSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/HydroidSystemsBlueprint"
            ]
        }
    },
    "Inaros": {
        "base": [
            "/Lotus/Powersuits/Sandman/Sandman"
        ],
        "prime": [
            "/Lotus/Powersuits/Sandman/InarosPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/MummyBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/MummyChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/MummyChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/MummyHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/MummyHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/MummySystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/MummySystemsBlueprint"
            ]
        }
    },
    "Ivara": {
        "base": [
            "/Lotus/Powersuits/Ranger/Ranger"
        ],
        "prime": [
            "/Lotus/Powersuits/Ranger/IvaraPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/RangerBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/RangerChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/RangerChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/RangerHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/RangerHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/RangerSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/RangerSystemsBlueprint"
            ]
        }
    },
    "Jade": {
        "base": [
            "/Lotus/Powersuits/Choir/Choir"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/ChoirBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/ChoirChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ChoirChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/ChoirHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ChoirHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/ChoirSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ChoirSystemsBlueprint"
            ]
        }
    },
    "Khora": {
        "base": [
            "/Lotus/Powersuits/Khora/Khora"
        ],
        "prime": [
            "/Lotus/Powersuits/Khora/KhoraPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/KhoraBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/KhoraChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/KhoraChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/KhoraHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/KhoraHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/KhoraSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/KhoraSystemsBlueprint"
            ]
        }
    },
    "Koumei": {
        "base": [
            "/Lotus/Powersuits/Koumei/Koumei"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/KoumeiBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/KoumeiChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/KoumeiChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/KoumeiHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/KoumeiHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/KoumeiSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/KoumeiSystemsBlueprint"
            ]
        }
    },
    "Kullervo": {
        "base": [
            "/Lotus/Powersuits/PaxDuviricus/PaxDuviricus"
        ],
        "prime": [
            "/Lotus/Powersuits/PaxDuviricus/KullervoPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/PaxDuviricusBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/PaxDuviricusChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PaxDuviricusChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/PaxDuviricusHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PaxDuviricusHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/PaxDuviricusSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PaxDuviricusSystemsBlueprint"
            ]
        }
    },
    "Lavos": {
        "base": [
            "/Lotus/Powersuits/Alchemist/Alchemist"
        ],
        "prime": [
            "/Lotus/Powersuits/Alchemist/LavosPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/LavosBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/LavosChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/LavosChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/LavosHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/LavosHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/LavosSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/LavosSystemsBlueprint"
            ]
        }
    },
    "Limbo": {
        "base": [
            "/Lotus/Powersuits/Magician/Magician"
        ],
        "prime": [
            "/Lotus/Powersuits/Magician/LimboPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/MagicianBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/MagicianChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/MagicianChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/MagicianHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/MagicianHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/MagicianSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/MagicianSystemsBlueprint"
            ]
        }
    },
    "Loki": {
        "base": [
            "/Lotus/Powersuits/Loki/Loki"
        ],
        "prime": [
            "/Lotus/Powersuits/Loki/LokiPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/LOKIBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/LOKIChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/LOKIChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/LOKIHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/LOKIHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/LOKISystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/LOKISystemsBlueprint"
            ]
        }
    },
    "Mag": {
        "base": [
            "/Lotus/Powersuits/Mag/Mag"
        ],
        "prime": [
            "/Lotus/Powersuits/Mag/MagPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/MagBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/MagChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/MagChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/MagHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/MagHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/MagSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/MagSystemsBlueprint"
            ]
        }
    },
    "Mesa": {
        "base": [
            "/Lotus/Powersuits/Cowgirl/Cowgirl"
        ],
        "prime": [
            "/Lotus/Powersuits/Cowgirl/MesaPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/GunslingerBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/GunslingerChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GunslingerChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/GunslingerHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GunslingerHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/GunslingerSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/GunslingerSystemsBlueprint"
            ]
        }
    },
    "Mirage": {
        "base": [
            "/Lotus/Powersuits/Harlequin/Harlequin"
        ],
        "prime": [
            "/Lotus/Powersuits/Harlequin/MiragePrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/HarlequinBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/HarlequinChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/HarlequinChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/HarlequinHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/HarlequinHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/HarlequinSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/HarlequinSystemsBlueprint"
            ]
        }
    },
    "Narin": {
        "base": [
            "/Lotus/Powersuits/Duelist/Duelist"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/NarinBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/NarinChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NarinChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/NarinHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NarinHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/NarinSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NarinSystemsBlueprint"
            ]
        }
    },
    "Nekros": {
        "base": [
            "/Lotus/Powersuits/Necro/Necro"
        ],
        "prime": [
            "/Lotus/Powersuits/Necro/NekrosPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/NecroBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/NecroChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NecroChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/NecroHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NecroHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/NecroSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NecroSystemsBlueprint"
            ]
        }
    },
    "Nezha": {
        "base": [
            "/Lotus/Powersuits/Nezha/Nezha"
        ],
        "prime": [
            "/Lotus/Powersuits/Nezha/NezhaPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/NezhaBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/NezhaChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NezhaChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/NezhaHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NezhaHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/NezhaSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NezhaSystemsBlueprint"
            ]
        }
    },
    "Nidus": {
        "base": [
            "/Lotus/Powersuits/Infestation/Infestation"
        ],
        "prime": [
            "/Lotus/Powersuits/Infestation/InfestationPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/NidusBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/NidusChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NidusChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/NidusHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NidusHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/NidusSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NidusSystemsBlueprint"
            ]
        }
    },
    "Nokko": {
        "base": [
            "/Lotus/Powersuits/Nokko/Nokko"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/NokkoBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/NokkoChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NokkoChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/NokkoHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NokkoHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/NokkoSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NokkoSystemsBlueprint"
            ]
        }
    },
    "Nova": {
        "base": [
            "/Lotus/Powersuits/AntiMatter/Anti"
        ],
        "prime": [
            "/Lotus/Powersuits/AntiMatter/NovaPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/NovaBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/NovaChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NovaChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/NovaHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NovaHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/NovaSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NovaSystemsBlueprint"
            ]
        }
    },
    "Nyx": {
        "base": [
            "/Lotus/Powersuits/Jade/Jade"
        ],
        "prime": [
            "/Lotus/Powersuits/Jade/NyxPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/NyxBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/NyxChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NyxChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/NyxHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NyxHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/NyxSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/NyxSystemsBlueprint"
            ]
        }
    },
    "Oberon": {
        "base": [
            "/Lotus/Powersuits/Paladin/Paladin"
        ],
        "prime": [
            "/Lotus/Powersuits/Paladin/PaladinPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/PaladinBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/PaladinChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PaladinChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/PaladinHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PaladinHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/PaladinSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/PaladinSystemsBlueprint"
            ]
        }
    },
    "Octavia": {
        "base": [
            "/Lotus/Powersuits/Bard/Bard"
        ],
        "prime": [
            "/Lotus/Powersuits/Bard/OctaviaPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/OctaviaBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/OctaviaChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/OctaviaChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/OctaviaHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/OctaviaHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/OctaviaSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/OctaviaSystemsBlueprint"
            ]
        }
    },
    "Oraxia": {
        "base": [
            "/Lotus/Powersuits/Oraxia/Oraxia"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/OraxiaBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/OraxiaChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/OraxiaChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/OraxiaHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/OraxiaHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/OraxiaSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/OraxiaSystemsBlueprint"
            ]
        }
    },
    "Protea": {
        "base": [
            "/Lotus/Powersuits/Odalisk/Odalisk"
        ],
        "prime": [
            "/Lotus/Powersuits/Odalisk/ProteaPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/ProteaBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/ProteaChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ProteaChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/ProteaHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ProteaHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/ProteaSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ProteaSystemsBlueprint"
            ]
        }
    },
    "Qorvex": {
        "base": [
            "/Lotus/Powersuits/ConcreteFrame/ConcreteFrame"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/ConcreteFrameBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/ConcreteFrameChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ConcreteFrameChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/ConcreteFrameHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ConcreteFrameHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/ConcreteFrameSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/ConcreteFrameSystemsBlueprint"
            ]
        }
    },
    "Revenant": {
        "base": [
            "/Lotus/Powersuits/Revenant/Revenant"
        ],
        "prime": [
            "/Lotus/Powersuits/Revenant/RevenantPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/RevenantBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/RevenantChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/RevenantChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/RevenantHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/RevenantHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/RevenantSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/RevenantSystemsBlueprint"
            ]
        }
    },
    "Rhino": {
        "base": [
            "/Lotus/Powersuits/Rhino/Rhino"
        ],
        "prime": [
            "/Lotus/Powersuits/Rhino/RhinoPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/RhinoBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/RhinoChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/RhinoChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/RhinoHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/RhinoHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/RhinoSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/RhinoSystemsBlueprint"
            ]
        }
    },
    "Saryn": {
        "base": [
            "/Lotus/Powersuits/Saryn/Saryn"
        ],
        "prime": [
            "/Lotus/Powersuits/Saryn/SarynPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/SarynBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/SarynChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/SarynChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/SarynHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/SarynHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/SarynSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/SarynSystemsBlueprint"
            ]
        }
    },
    "Sevagoth": {
        "base": [
            "/Lotus/Powersuits/Wraith/Wraith"
        ],
        "prime": [
            "/Lotus/Powersuits/Wraith/SevagothPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/WraithBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/WraithChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WraithChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/WraithHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WraithHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/WraithSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WraithSystemsBlueprint"
            ]
        }
    },
    "Sirius & Orion": {
        "base": [
            "/Lotus/Powersuits/SiriusOrion/SiriusSuit"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/SiriusOrionBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/SiriusOrionChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/SiriusOrionChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/SiriusOrionHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/SiriusOrionHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/SiriusOrionSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/SiriusOrionSystemsBlueprint"
            ]
        }
    },
    "Styanax": {
        "base": [
            "/Lotus/Powersuits/Hoplite/Hoplite"
        ],
        "prime": [
            "/Lotus/Powersuits/Hoplite/StyanaxPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/StyanaxBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/StyanaxChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/StyanaxChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/StyanaxHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/StyanaxHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/StyanaxSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/StyanaxSystemsBlueprint"
            ]
        }
    },
    "Temple": {
        "base": [
            "/Lotus/Powersuits/Temple/Temple"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/TempleBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/TempleChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TempleChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/TempleHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TempleHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/TempleSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TempleSystemsBlueprint"
            ]
        }
    },
    "Titania": {
        "base": [
            "/Lotus/Powersuits/Fairy/Fairy"
        ],
        "prime": [
            "/Lotus/Powersuits/Fairy/TitaniaPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/FairyBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/FairyChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/FairyChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/FairyHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/FairyHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/FairySystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/FairySystemsBlueprint"
            ]
        }
    },
    "Trinity": {
        "base": [
            "/Lotus/Powersuits/Trinity/Trinity"
        ],
        "prime": [
            "/Lotus/Powersuits/Trinity/TrinityPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/TrinityBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/TrinityChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TrinityChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/TrinityHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TrinityHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/TrinitySystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TrinitySystemsBlueprint"
            ]
        }
    },
    "Uriel": {
        "base": [
            "/Lotus/Powersuits/DemonFrame/DemonFrame"
        ],
        "prime": [],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/UrielBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/UrielChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/UrielChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/UrielHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/UrielHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/UrielSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/UrielSystemsBlueprint"
            ]
        }
    },
    "Valkyr": {
        "base": [
            "/Lotus/Powersuits/Berserker/Berserker"
        ],
        "prime": [
            "/Lotus/Powersuits/Berserker/ValkyrPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/BerserkerBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/BerserkerChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BerserkerChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/BerserkerHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BerserkerHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/BerserkerSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BerserkerSystemsBlueprint"
            ]
        }
    },
    "Vauban": {
        "base": [
            "/Lotus/Powersuits/Trapper/Trapper"
        ],
        "prime": [
            "/Lotus/Powersuits/Trapper/TrapperPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/TrapperBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/TrapperChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TrapperChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/TrapperHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TrapperHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/TrapperSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TrapperSystemsBlueprint"
            ]
        }
    },
    "Volt": {
        "base": [
            "/Lotus/Powersuits/Volt/Volt"
        ],
        "prime": [
            "/Lotus/Powersuits/Volt/VoltPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/VOLTBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/VOLTChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/VOLTChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/VOLTHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/VOLTHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/VOLTSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/VOLTSystemsBlueprint"
            ]
        }
    },
    "Voruna": {
        "base": [
            "/Lotus/Powersuits/Werewolf/Werewolf"
        ],
        "prime": [
            "/Lotus/Powersuits/Werewolf/VorunaPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/WolfFrameBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/WolfFrameChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WolfFrameChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/WolfFrameHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WolfFrameHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/WolfFrameSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WolfFrameSystemsBlueprint"
            ]
        }
    },
    "Wisp": {
        "base": [
            "/Lotus/Powersuits/Wisp/Wisp"
        ],
        "prime": [
            "/Lotus/Powersuits/Wisp/WispPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/WispBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/WispChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WispChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/WispHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WispHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/WispSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WispSystemsBlueprint"
            ]
        }
    },
    "Wukong": {
        "base": [
            "/Lotus/Powersuits/MonkeyKing/MonkeyKing"
        ],
        "prime": [
            "/Lotus/Powersuits/MonkeyKing/WukongPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/WukongBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/WukongChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WukongChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/WukongHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WukongHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/WukongSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/WukongSystemsBlueprint"
            ]
        }
    },
    "Xaku": {
        "base": [
            "/Lotus/Powersuits/BrokenFrame/BrokenFrame"
        ],
        "prime": [
            "/Lotus/Powersuits/BrokenFrame/XakuPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/BrokenFrameBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/BrokenFrameChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BrokenFrameChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/BrokenFrameHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BrokenFrameHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/BrokenFrameSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/BrokenFrameSystemsBlueprint"
            ]
        }
    },
    "Yareli": {
        "base": [
            "/Lotus/Powersuits/Yareli/Yareli"
        ],
        "prime": [
            "/Lotus/Powersuits/Yareli/YareliPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/YareliBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/YareliChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/YareliChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/YareliHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/YareliHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/YareliSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/YareliSystemsBlueprint"
            ]
        }
    },
    "Zephyr": {
        "base": [
            "/Lotus/Powersuits/Tengu/Tengu"
        ],
        "prime": [
            "/Lotus/Powersuits/Tengu/ZephyrPrime"
        ],
        "parts": {
            "Main BP": [
                "/Lotus/Types/Recipes/WarframeRecipes/TenguBlueprint"
            ],
            "Chassis": [
                "/Lotus/Types/Recipes/WarframeRecipes/TenguChassisComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TenguChassisBlueprint"
            ],
            "Neuroptics": [
                "/Lotus/Types/Recipes/WarframeRecipes/TenguHelmetComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TenguHelmetBlueprint"
            ],
            "Systems": [
                "/Lotus/Types/Recipes/WarframeRecipes/TenguSystemsComponent",
                "/Lotus/Types/Recipes/WarframeRecipes/TenguSystemsBlueprint"
            ]
        }
    }
};

const ALECA_INCARNON_MAP = {
    "inc-boar": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/BoarIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Shotgun/FullAutoShotgun",
            "/Lotus/Weapons/Tenno/Shotgun/PrimeBoar"
        ]
    },
    "inc-gammacor": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/GammacorIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Syndicates/CephalonSuda/Pistols/CSDroidArray",
            "/Lotus/Weapons/Syndicates/CephalonSuda/Pistols/CSSynoidGammacor"
        ]
    },
    "inc-angstrum": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/AngstrumIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Corpus/Pistols/CrpHandRL/CorpusHandRocketLauncher",
            "/Lotus/Weapons/Corpus/Pistols/CrpHandRL/PrismaAngstrum"
        ]
    },
    "inc-gorgon": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/GorgonIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Rifle/HeavyRifle",
            "/Lotus/Weapons/Grineer/LongGuns/WraithGorgon/WraithGorgon",
            "/Lotus/Weapons/Grineer/LongGuns/VoidTraderGorgon/VTGorgon"
        ]
    },
    "inc-anku": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/AnkuIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Scythe/ParisScythe/ParisScythe"
        ]
    },
    "inc-bo": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/BoIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Staff/Staff",
            "/Lotus/Weapons/Tenno/Melee/Staff/PrimeBo/PrimeBoWeapon",
            "/Lotus/Weapons/MK1Series/MK1Bo"
        ]
    },
    "inc-latron": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/LatronIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Rifle/SemiAutoRifle",
            "/Lotus/Weapons/Tenno/Rifle/LatronPrime",
            "/Lotus/Weapons/Tenno/LongGuns/WraithLatron/WraithLatron"
        ]
    },
    "inc-furis": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/FurisIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Pistol/AutoPistol",
            "/Lotus/Weapons/MK1Series/MK1Furis"
        ]
    },
    "inc-furax": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/FuraxIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Fist/Fist",
            "/Lotus/Weapons/Tenno/Melee/Fist/FuraxWraith",
            "/Lotus/Weapons/MK1Series/MK1Furax"
        ]
    },
    "inc-strun": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/StrunIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/MK1Series/MK1Strun",
            "/Lotus/Weapons/Tenno/Shotgun/Shotgun",
            "/Lotus/Weapons/Tenno/LongGuns/PrimeStrun/PrimeStrunWeapon",
            "/Lotus/Weapons/Tenno/Shotgun/ShotgunVandal"
        ]
    },
    "inc-lex": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/LexIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Pistol/HeavyPistol",
            "/Lotus/Weapons/Tenno/Pistols/PrimeLex/PrimeLex"
        ]
    },
    "inc-magistar": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/MagistarIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Maces/PaladinMace/PaladinMaceWeapon",
            "/Lotus/Weapons/Syndicates/NewLoka/Melee/NLMagistar"
        ]
    },
    "inc-boltor": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/BoltorIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Rifle/BoltoRifle",
            "/Lotus/Weapons/Tenno/LongGuns/PrimeBoltor/PrimeBoltor",
            "/Lotus/Weapons/Syndicates/ArbitersOfHexis/LongGuns/AHBoltor"
        ]
    },
    "inc-bronco": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/BroncoIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Pistol/HandShotGun",
            "/Lotus/Weapons/Tenno/Pistol/BroncoPrime"
        ]
    },
    "inc-ceramic-dagger": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/CeramicDaggerIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Dagger/CeramicDagger"
        ]
    },
    "inc-torid": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/ToridIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/ClanTech/Bio/BioWeapon"
        ]
    },
    "inc-dual-toxocyst": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/DualToxocystIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Infested/Pistols/InfVomitGun/InfVomitGunWep"
        ]
    },
    "inc-dual-ichor": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/DualIchorIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Axe/DualInfestedAxesWeapon"
        ]
    },
    "inc-miter": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/MiterIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Grineer/LongGuns/GrineerSawbladeGun/SawBladeGun"
        ]
    },
    "inc-atomos": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/AtomosIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Grineer/Pistols/HeatGun/GrnHeatGun"
        ]
    },
    "inc-ack-brunt": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/AckAndBruntIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Grineer/Melee/GrineerTylAxeAndBoar/RegorAxeShield"
        ]
    },
    "inc-soma": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/SomaIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Rifle/TennoAR",
            "/Lotus/Weapons/Tenno/LongGuns/PrimeSoma/PrimeSomaRifle"
        ]
    },
    "inc-vasto": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/VastoIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Pistol/RevolverPistol",
            "/Lotus/Weapons/Tenno/Pistols/PrimeVasto/PrimeVastoPistol"
        ]
    },
    "inc-nami-solo": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/NamiSoloIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Swords/CutlassAndPoignard/TennoCutlass"
        ]
    },
    "inc-burston": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/BurstonIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Rifle/BurstRifle",
            "/Lotus/Weapons/Tenno/LongGuns/PrimeBurston/PrimeBurston"
        ]
    },
    "inc-zylok": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/ZylokIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Pistols/ConclaveLeverPistol/ConclaveLeverPistol",
            "/Lotus/Weapons/Tenno/Pistols/PrimeZylok/ZylokPrimePistol"
        ]
    },
    "inc-sibear": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/SibearIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Hammer/IceHammer/IceHammer"
        ]
    },
    "inc-dread": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/DreadIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Bows/StalkerBow"
        ]
    },
    "inc-despair": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/DespairIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/ThrowingWeapons/StalkerKunai"
        ]
    },
    "inc-hate": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/HateIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Scythe/StalkerScytheWeapon"
        ]
    },
    "inc-dera": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/DeraIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/ClanTech/Energy/EnergyRifle",
            "/Lotus/Weapons/ClanTech/Energy/DeraVandal"
        ]
    },
    "inc-sybaris": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/SybarisIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/LongGuns/DexTheThird/DexTheThird",
            "/Lotus/Weapons/Tenno/LongGuns/TnoLeverAction/TnoLeverActionRifle",
            "/Lotus/Weapons/Tenno/LongGuns/PrimeSybaris/PrimeSybarisRifle"
        ]
    },
    "inc-cestra": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/CestraIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Corpus/Pistols/CorpusMinigun/CorpusMinigun"
        ]
    },
    "inc-sicarus": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/SicarusIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Pistol/BurstPistol",
            "/Lotus/Weapons/Tenno/Pistols/PrimeSicarus/PrimeSicarusPistol"
        ]
    },
    "inc-okina": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/OkinaIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Swords/TennoSai/TennoSais",
            "/Lotus/Weapons/Tenno/Melee/Swords/PrimeOkina/PrimeOkina"
        ]
    },
    "inc-vectis": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/VectisIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Rifle/TennoSniperRifle",
            "/Lotus/Weapons/Tenno/LongGuns/PrimeVectis/PrimeVectisRifle"
        ]
    },
    "inc-stug": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/StugIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Grineer/Pistols/GrineerCrossbow/GrineerGooGun"
        ]
    },
    "inc-ballistica": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/BallisticaIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Pistols/AutomaticHandCrossbow/AutoCrossBow",
            "/Lotus/Weapons/Tenno/Pistols/PrimeBallistica/PrimeBallistica",
            "/Lotus/Weapons/Syndicates/RedVeil/Pistols/RVBallistica"
        ]
    },
    "inc-destreza": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/DestrezaIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Melee/Swords/TnoRapier/TnoRapier",
            "/Lotus/Weapons/Tenno/Melee/Swords/PRapier/DestrezaPrime"
        ]
    },
    "inc-obex": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/ObexIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Corpus/Melee/KickAndPunch/KickPunchWeapon",
            "/Lotus/Weapons/Corpus/Melee/KickAndPunch/PrismaObex"
        ]
    },
    "inc-braton": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/BratonIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Rifle/Rifle",
            "/Lotus/Weapons/Tenno/Rifle/BratonPrime",
            "/Lotus/Weapons/Tenno/Rifle/VIPRifle",
            "/Lotus/Weapons/Tenno/Rifle/StartingRifle"
        ]
    },
    "inc-lato": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/LatoIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/Pistol/Pistol",
            "/Lotus/Weapons/Tenno/Pistol/LatoPrime",
            "/Lotus/Weapons/Tenno/Pistol/LatoVandal"
        ]
    },
    "inc-skana": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Melee/SkanaIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/VoidTrader/PrismaSkana",
            "/Lotus/Weapons/Tenno/Melee/LongSword/LongSword",
            "/Lotus/Weapons/Tenno/Melee/LongSword/SkanaPrime"
        ]
    },
    "inc-paris": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Primary/ParisIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/MK1Series/MK1Paris",
            "/Lotus/Weapons/Tenno/Bows/HuntingBow",
            "/Lotus/Weapons/Tenno/Bows/PrimeHuntingBow"
        ]
    },
    "inc-kunai": {
        "adapter": "/Lotus/Types/Items/MiscItems/IncarnonAdapters/Secondary/KunaiIncarnonUnlocker",
        "weapons": [
            "/Lotus/Weapons/Tenno/ThrowingWeapons/Kunai",
            "/Lotus/Weapons/MK1Series/MK1Kunai"
        ]
    }
};
