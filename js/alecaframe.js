// ==================== ALECAFRAME LOCAL LIVE SYNC (100% IN-BROWSER) ====================
// Decrypts %LOCALAPPDATA%\AlecaFrame\lastData.dat (AES-128-CBC-PKCS7) or reads plain inventory.json
// entirely client-side with zero uploads. Supports File System Access API live-refresh & auto-watch.

const ALECA_SETTINGS_KEY = 'wf_alecaframe_settings_v1';
const ALECA_META_KEY = 'wf_alecaframe_meta_v1';
const ALECA_IDB_NAME = 'wf_alecaframe_handles_v1';
const ALECA_IDB_STORE = 'handles';
const ALECA_IDB_HANDLE_KEY = 'lastDataDat';
const ALECA_WATCH_INTERVAL_MS = 15000;
const ALECA_DEFAULT_PATH = '%LOCALAPPDATA%\\AlecaFrame\\lastData.dat';

// Static AES-128-CBC key & IV used by AlecaFrame for local lastData.dat caching
const ALECA_AES_KEY = new Uint8Array([76, 69, 79, 45, 65, 76, 69, 67, 9, 69, 79, 45, 65, 76, 69, 67]);
const ALECA_AES_IV = new Uint8Array([49, 50, 70, 71, 66, 51, 54, 45, 76, 69, 51, 45, 113, 61, 57, 0]);

const ALECA_DEFAULT_SETTINGS = {
    syncMods: true,
    syncWarframes: true,
    countMasteredFrames: true,
    syncSyndicates: true,
    syncIncarnons: true,
    syncDailyWeekly: true,
    exactMirror: false,
    autoWatch: false
};

let alecaFileHandle = null;
let alecaLocalEndpoint = null;
let alecaLastModified = 0;
let alecaLastSize = 0;
let alecaWatchTimer = null;
let alecaIsSyncing = false;

// ==================== PURE-JS AES-128-CBC-PKCS7 FALLBACK (WORKS ON file://) ====================
const _AES_SBOX = new Uint8Array([
    0x63,0x7c,0x77,0x7b,0xf2,0x6b,0x6f,0xc5,0x30,0x01,0x67,0x2b,0xfe,0xd7,0xab,0x76,
    0xca,0x82,0xc9,0x7d,0xfa,0x59,0x47,0xf0,0xad,0xd4,0xa2,0xaf,0x9c,0xa4,0x72,0xc0,
    0xb7,0xfd,0x93,0x26,0x36,0x3f,0xf7,0xcc,0x34,0xa5,0xe5,0xf1,0x71,0xd8,0x31,0x15,
    0x04,0xc7,0x23,0xc3,0x18,0x96,0x05,0x9a,0x07,0x12,0x80,0xe2,0xeb,0x27,0xb2,0x75,
    0x09,0x83,0x2c,0x1a,0x1b,0x6e,0x5a,0xa0,0x52,0x3b,0xd6,0xb3,0x29,0xe3,0x2f,0x84,
    0x53,0xd1,0x00,0xed,0x20,0xfc,0xb1,0x5b,0x6a,0xcb,0xbe,0x39,0x4a,0x4c,0x58,0xcf,
    0xd0,0xef,0xaa,0xfb,0x43,0x4d,0x33,0x85,0x45,0xf9,0x02,0x7f,0x50,0x3c,0x9f,0xa8,
    0x51,0xa3,0x40,0x8f,0x92,0x9d,0x38,0xf5,0xbc,0xb6,0xda,0x21,0x10,0xff,0xf3,0xd2,
    0xcd,0x0c,0x13,0xec,0x5f,0x97,0x44,0x17,0xc4,0xa7,0x7e,0x3d,0x64,0x5d,0x19,0x73,
    0x60,0x81,0x4f,0xdc,0x22,0x2a,0x90,0x88,0x46,0xee,0xb8,0x14,0xde,0x5e,0x0b,0xdb,
    0xe0,0x32,0x3a,0x0a,0x49,0x06,0x24,0x5c,0xc2,0xd3,0xac,0x62,0x91,0x95,0xe4,0x79,
    0xe7,0xc8,0x37,0x6d,0x8d,0xd5,0x4e,0xa9,0x6c,0x56,0xf4,0xea,0x65,0x7a,0xae,0x08,
    0xba,0x78,0x25,0x2e,0x1c,0xa6,0xb4,0xc6,0xe8,0xdd,0x74,0x1f,0x4b,0xbd,0x8b,0x8a,
    0x70,0x3e,0xb5,0x66,0x48,0x03,0xf6,0x0e,0x61,0x35,0x57,0xb9,0x86,0xc1,0x1d,0x9e,
    0xe1,0xf8,0x98,0x11,0x69,0xd9,0x8e,0x94,0x9b,0x1e,0x87,0xe9,0xce,0x55,0x28,0xdf,
    0x8c,0xa1,0x89,0x0d,0xbf,0xe6,0x42,0x68,0x41,0x99,0x2d,0x0f,0xb0,0x54,0xbb,0x16
]);

const _AES_INV_SBOX = new Uint8Array(256);
for (let i = 0; i < 256; i++) _AES_INV_SBOX[_AES_SBOX[i]] = i;

const _AES_RCON = [0x00, 0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36];

function _aesExpandKey128(key) {
    const rk = new Uint8Array(176);
    rk.set(key);
    let bytes = 16;
    let rconIdx = 1;
    const temp = new Uint8Array(4);
    while (bytes < 176) {
        temp[0] = rk[bytes - 4];
        temp[1] = rk[bytes - 3];
        temp[2] = rk[bytes - 2];
        temp[3] = rk[bytes - 1];
        if (bytes % 16 === 0) {
            const t = temp[0];
            temp[0] = _AES_SBOX[temp[1]] ^ _AES_RCON[rconIdx++];
            temp[1] = _AES_SBOX[temp[2]];
            temp[2] = _AES_SBOX[temp[3]];
            temp[3] = _AES_SBOX[t];
        }
        for (let i = 0; i < 4; i++) {
            rk[bytes] = rk[bytes - 16] ^ temp[i];
            bytes++;
        }
    }
    return rk;
}

// Precomputed GF(2^8) multiplication tables for fast InvMixColumns (9, 11, 13, 14)
function _buildGmulTable(factor) {
    const tbl = new Uint8Array(256);
    for (let i = 0; i < 256; i++) {
        let a = i;
        let b = factor;
        let p = 0;
        for (let bit = 0; bit < 8; bit++) {
            if (b & 1) p ^= a;
            const hi = a & 0x80;
            a = (a << 1) & 0xff;
            if (hi) a ^= 0x1b;
            b >>= 1;
        }
        tbl[i] = p;
    }
    return tbl;
}

const _MUL9 = _buildGmulTable(9);
const _MUL11 = _buildGmulTable(11);
const _MUL13 = _buildGmulTable(13);
const _MUL14 = _buildGmulTable(14);

function _aesDecryptBlock(input, offset, rk, out, outOffset) {
    const s = new Uint8Array(16);
    for (let i = 0; i < 16; i++) s[i] = input[offset + i] ^ rk[160 + i];

    for (let round = 9; round >= 0; round--) {
        // InvShiftRows (column-major state)
        let t = s[13]; s[13] = s[9]; s[9] = s[5]; s[5] = s[1]; s[1] = t;
        t = s[2]; s[2] = s[10]; s[10] = t;
        t = s[6]; s[6] = s[14]; s[14] = t;
        t = s[3]; s[3] = s[7]; s[7] = s[11]; s[11] = s[15]; s[15] = t;

        // InvSubBytes + AddRoundKey
        const base = round * 16;
        for (let i = 0; i < 16; i++) {
            s[i] = _AES_INV_SBOX[s[i]] ^ rk[base + i];
        }

        // InvMixColumns (skip on final round 0)
        if (round > 0) {
            for (let c = 0; c < 16; c += 4) {
                const s0 = s[c], s1 = s[c + 1], s2 = s[c + 2], s3 = s[c + 3];
                s[c]     = _MUL14[s0] ^ _MUL11[s1] ^ _MUL13[s2] ^ _MUL9[s3];
                s[c + 1] = _MUL9[s0]  ^ _MUL14[s1] ^ _MUL11[s2] ^ _MUL13[s3];
                s[c + 2] = _MUL13[s0] ^ _MUL9[s1]  ^ _MUL14[s2] ^ _MUL11[s3];
                s[c + 3] = _MUL11[s0] ^ _MUL13[s1] ^ _MUL9[s2]  ^ _MUL14[s3];
            }
        }
    }

    for (let i = 0; i < 16; i++) out[outOffset + i] = s[i];
}

function decryptAes128CbcPkcs7Js(cipherBytes, key, iv) {
    if (cipherBytes.length === 0 || cipherBytes.length % 16 !== 0) {
        throw new Error('Encrypted data length is not a multiple of 16 bytes.');
    }
    const rk = _aesExpandKey128(key);
    const plain = new Uint8Array(cipherBytes.length);
    const blockOut = new Uint8Array(16);

    for (let off = 0; off < cipherBytes.length; off += 16) {
        _aesDecryptBlock(cipherBytes, off, rk, blockOut, 0);
        if (off === 0) {
            for (let i = 0; i < 16; i++) plain[i] = blockOut[i] ^ iv[i];
        } else {
            for (let i = 0; i < 16; i++) plain[off + i] = blockOut[i] ^ cipherBytes[off - 16 + i];
        }
    }

    const pad = plain[plain.length - 1];
    if (pad < 1 || pad > 16) {
        throw new Error('Invalid PKCS#7 padding (file may not be a valid AlecaFrame lastData.dat).');
    }
    for (let i = plain.length - pad; i < plain.length; i++) {
        if (plain[i] !== pad) {
            throw new Error('Corrupt PKCS#7 padding (file may not be a valid AlecaFrame lastData.dat).');
        }
    }
    return plain.subarray(0, plain.length - pad);
}

async function decryptAlecaFrameBuffer(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    if (bytes.length === 0) {
        throw new Error('Selected file is empty.');
    }

    // Check if file is already plain UTF-8 JSON (e.g. decrypted inventory.json or warframe-api-helper dump)
    let startIdx = 0;
    if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
        startIdx = 3; // UTF-8 BOM
    }
    while (startIdx < bytes.length && (bytes[startIdx] === 0x20 || bytes[startIdx] === 0x09 || bytes[startIdx] === 0x0a || bytes[startIdx] === 0x0d)) {
        startIdx++;
    }

    let plainBytes;
    if (startIdx < bytes.length && bytes[startIdx] === 0x7b) {
        plainBytes = bytes.subarray(startIdx);
    } else {
        // Encrypted AlecaFrame lastData.dat -> AES-128-CBC-PKCS7
        if (typeof crypto !== 'undefined' && crypto.subtle && typeof crypto.subtle.importKey === 'function') {
            try {
                const cryptoKey = await crypto.subtle.importKey(
                    'raw',
                    ALECA_AES_KEY,
                    { name: 'AES-CBC' },
                    false,
                    ['decrypt']
                );
                const decryptedBuf = await crypto.subtle.decrypt(
                    { name: 'AES-CBC', iv: ALECA_AES_IV },
                    cryptoKey,
                    bytes
                );
                plainBytes = new Uint8Array(decryptedBuf);
            } catch {
                // Fallback to JS decryptor in case Web Crypto rejects in a restricted context
                plainBytes = decryptAes128CbcPkcs7Js(bytes, ALECA_AES_KEY, ALECA_AES_IV);
            }
        } else {
            plainBytes = decryptAes128CbcPkcs7Js(bytes, ALECA_AES_KEY, ALECA_AES_IV);
        }
    }

    const text = new TextDecoder('utf-8').decode(plainBytes);
    let parsed;
    try {
        parsed = JSON.parse(text);
    } catch {
        throw new Error('Decrypted file is not valid JSON. Make sure you selected AlecaFrame\'s lastData.dat or a Warframe inventory.json.');
    }

    // AlecaFrame wraps the raw Warframe inventory inside { InventoryJson: "..." }
    if (parsed && parsed.InventoryJson) {
        parsed = typeof parsed.InventoryJson === 'string'
            ? JSON.parse(parsed.InventoryJson)
            : parsed.InventoryJson;
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Unexpected inventory structure (expected a JSON object).');
    }

    const looksLikeInventory = (
        Array.isArray(parsed.Suits) ||
        Array.isArray(parsed.Upgrades) ||
        Array.isArray(parsed.RawUpgrades) ||
        Array.isArray(parsed.Affiliations) ||
        Array.isArray(parsed.MiscItems) ||
        Array.isArray(parsed.Recipes) ||
        Array.isArray(parsed.XPInfo)
    );
    if (!looksLikeInventory) {
        throw new Error('File decoded as JSON, but does not look like a Warframe inventory snapshot.');
    }

    return parsed;
}

// ==================== SETTINGS & METADATA STORAGE ====================
function loadAlecaSettings() {
    const saved = safeParseJson(localStorage.getItem(ALECA_SETTINGS_KEY), {});
    return Object.assign({}, ALECA_DEFAULT_SETTINGS, saved);
}

function saveAlecaSettings(settings) {
    localStorage.setItem(ALECA_SETTINGS_KEY, JSON.stringify(settings));
}

function loadAlecaMeta() {
    return safeParseJson(localStorage.getItem(ALECA_META_KEY), null);
}

function saveAlecaMeta(meta) {
    localStorage.setItem(ALECA_META_KEY, JSON.stringify(meta));
}

// ==================== INDEXEDDB FILE HANDLE PERSISTENCE ====================
function _openAlecaIdb() {
    return new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') {
            reject(new Error('IndexedDB unavailable'));
            return;
        }
        const req = indexedDB.open(ALECA_IDB_NAME, 1);
        req.onupgradeneeded = () => {
            if (!req.result.objectStoreNames.contains(ALECA_IDB_STORE)) {
                req.result.createObjectStore(ALECA_IDB_STORE);
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function saveStoredFileHandle(handle) {
    try {
        const db = await _openAlecaIdb();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(ALECA_IDB_STORE, 'readwrite');
            tx.objectStore(ALECA_IDB_STORE).put(handle, ALECA_IDB_HANDLE_KEY);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
        db.close();
    } catch {
        // Ignore IndexedDB errors (e.g., private browsing or restricted file://)
    }
}

async function loadStoredFileHandle() {
    try {
        const db = await _openAlecaIdb();
        const handle = await new Promise((resolve, reject) => {
            const tx = db.transaction(ALECA_IDB_STORE, 'readonly');
            const req = tx.objectStore(ALECA_IDB_STORE).get(ALECA_IDB_HANDLE_KEY);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
        });
        db.close();
        return handle;
    } catch {
        return null;
    }
}

async function clearStoredFileHandle() {
    try {
        const db = await _openAlecaIdb();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(ALECA_IDB_STORE, 'readwrite');
            tx.objectStore(ALECA_IDB_STORE).delete(ALECA_IDB_HANDLE_KEY);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
        db.close();
    } catch {
        // Ignore
    }
}

// ==================== CORE INVENTORY -> TRACKER MAPPER ====================
function _normPath(p) {
    return typeof p === 'string' ? p.trim().toLowerCase() : '';
}

function _hasAny(paths, set) {
    if (!Array.isArray(paths) || paths.length === 0) return false;
    for (let i = 0; i < paths.length; i++) {
        if (set.has(_normPath(paths[i]))) return true;
    }
    return false;
}

function _resolveSyndicateId(tag) {
    if (!tag || typeof tag !== 'string') return null;
    if (ALECA_SYNDICATE_TAG_MAP[tag]) return ALECA_SYNDICATE_TAG_MAP[tag];
    // Fallback pattern matchers for Update 45 Tau syndicates
    if (/fornax/i.test(tag)) return 'fornax';
    if (/highmoon|cleaving|glaive|perita|hmsyndicate/i.test(tag)) return 'cleaving-glaive';
    return null;
}

function _isIgnoredAffiliationTag(tag) {
    return /^(RadioLegion|ConclaveSyndicate|AssassinsSyndicate|EventSyndicate|NightcapJournalSyndicate)/i.test(tag);
}

function applyAlecaInventory(inv, options) {
    const opts = Object.assign({}, ALECA_DEFAULT_SETTINGS, options || {});
    const summary = {
        modsOwned: 0,
        modsTotal: Object.keys(ALECA_MOD_MAP).length,
        wfBaseOwned: 0,
        wfPrimeOwned: 0,
        wfPartsOwned: 0,
        syndicatesUpdated: 0,
        incarnonsAcquired: 0,
        incarnonsInstalled: 0,
        dailyWeeklyUpdated: 0,
        unmatchedSyndicates: [],
        account: {
            mr: typeof inv.PlayerLevel === 'number' ? inv.PlayerLevel : null,
            credits: typeof inv.RegularCredits === 'number' ? inv.RegularCredits : null,
            platinum: typeof inv.PremiumCredits === 'number' ? inv.PremiumCredits : null,
            endo: typeof inv.FusionPoints === 'number' ? inv.FusionPoints : null,
            trades: typeof inv.TradesRemaining === 'number' ? inv.TradesRemaining : null
        }
    };

    // Load current checklist state from DOM/storage so we update cleanly
    const checklistState = getChecklistStateObject();

    // ---- 1. ESSENTIAL MODS ----
    if (opts.syncMods) {
        const ownedMods = new Set();
        if (Array.isArray(inv.Upgrades)) {
            inv.Upgrades.forEach(u => {
                if (u && u.ItemType) ownedMods.add(_normPath(u.ItemType));
            });
        }
        if (Array.isArray(inv.RawUpgrades)) {
            inv.RawUpgrades.forEach(u => {
                if (u && u.ItemType && (u.ItemCount === undefined || u.ItemCount > 0)) {
                    ownedMods.add(_normPath(u.ItemType));
                }
            });
        }

        for (const [modId, paths] of Object.entries(ALECA_MOD_MAP)) {
            const owned = _hasAny(paths, ownedMods);
            if (owned) {
                checklistState[modId] = true;
                summary.modsOwned++;
            } else if (opts.exactMirror) {
                delete checklistState[modId];
            }
        }
    }

    // ---- 2. WARFRAMES ARSENAL & FOUNDRY ----
    if (opts.syncWarframes) {
        const ownedSuits = new Set();
        if (Array.isArray(inv.Suits)) {
            inv.Suits.forEach(s => {
                if (s && s.ItemType) ownedSuits.add(_normPath(s.ItemType));
            });
        }

        const helminthSuits = new Set();
        if (inv.InfestedFoundry && Array.isArray(inv.InfestedFoundry.ConsumedSuits)) {
            inv.InfestedFoundry.ConsumedSuits.forEach(cs => {
                if (cs && cs.s) helminthSuits.add(_normPath(cs.s));
            });
        }

        const masteredSuits = new Set();
        if (Array.isArray(inv.XPInfo)) {
            inv.XPInfo.forEach(xp => {
                if (xp && xp.ItemType && (xp.XP || 0) >= 900000) {
                    masteredSuits.add(_normPath(xp.ItemType));
                }
            });
        }

        const ownedParts = new Set();
        if (Array.isArray(inv.Recipes)) {
            inv.Recipes.forEach(r => {
                if (r && r.ItemType && (r.ItemCount === undefined || r.ItemCount > 0)) {
                    ownedParts.add(_normPath(r.ItemType));
                }
            });
        }
        if (Array.isArray(inv.MiscItems)) {
            inv.MiscItems.forEach(m => {
                if (m && m.ItemType && (m.ItemCount === undefined || m.ItemCount > 0)) {
                    ownedParts.add(_normPath(m.ItemType));
                }
            });
        }
        if (Array.isArray(inv.PendingRecipes)) {
            inv.PendingRecipes.forEach(pr => {
                if (pr && pr.ItemType) ownedParts.add(_normPath(pr.ItemType));
            });
        }

        WARFRAMES.forEach(wf => {
            const map = ALECA_WARFRAME_MAP[wf.name];
            if (!map) return;
            const st = wfGetFrameState(wf.name);

            const hasBaseLive = _hasAny(map.base, ownedSuits);
            const hasBaseHistory = opts.countMasteredFrames && (
                _hasAny(map.base, helminthSuits) || _hasAny(map.base, masteredSuits)
            );
            const hasBase = hasBaseLive || hasBaseHistory;

            if (hasBase) {
                st.base = true;
                summary.wfBaseOwned++;
            } else if (opts.exactMirror) {
                st.base = false;
            }

            if (wf.hasPrime) {
                const hasPrimeLive = _hasAny(map.prime, ownedSuits);
                const hasPrimeHistory = opts.countMasteredFrames && _hasAny(map.prime, masteredSuits);
                const hasPrime = hasPrimeLive || hasPrimeHistory;
                if (hasPrime) {
                    st.prime = true;
                    summary.wfPrimeOwned++;
                } else if (opts.exactMirror) {
                    st.prime = false;
                }
            }

            // Always sync Foundry parts/BPs accurately to current inventory
            if (map.parts) {
                for (const [partName, spec] of Object.entries(map.parts)) {
                    let hasPart = false;
                    if (Array.isArray(spec)) {
                        hasPart = _hasAny(spec, ownedParts);
                    } else if (spec && Array.isArray(spec.allOf)) {
                        hasPart = spec.allOf.every(group => _hasAny(group, ownedParts));
                    }
                    st.parts[partName] = hasPart;
                    if (hasPart) summary.wfPartsOwned++;
                }
            }
        });

        wfSaveState();
        wfRenderGrid();
    }

    // ---- 3. SYNDICATES ----
    if (opts.syncSyndicates && Array.isArray(inv.Affiliations)) {
        inv.Affiliations.forEach(aff => {
            if (!aff || !aff.Tag) return;
            const synId = _resolveSyndicateId(aff.Tag);
            if (!synId) {
                if (!_isIgnoredAffiliationTag(aff.Tag)) {
                    summary.unmatchedSyndicates.push(`${aff.Tag} (Title: ${aff.Title ?? 'none'}, Standing: ${aff.Standing ?? 0})`);
                }
                return;
            }

            const syn = ALL_SYNDICATES.find(s => s.id === synId);
            if (!syn || !syndicateState[synId]) return;

            const rawStanding = typeof aff.Standing === 'number' ? aff.Standing : 0;

            if (syn.noRank) {
                // Cephalon Simaris (0..125,000)
                syndicateState[synId].standing = Math.max(0, Math.min(syn.fixedCap || 125000, Math.round(rawStanding)));
            } else if (syn.noStanding) {
                // Kahl's Garrison (Rank 1..5)
                const rawRank = typeof aff.Title === 'number' ? aff.Title : (rawStanding + 1);
                syndicateState[synId].rank = Math.max(syn.minRank, Math.min(syn.maxRank, rawRank));
                syndicateState[synId].standing = 0;
            } else {
                const rawRank = typeof aff.Title === 'number' ? aff.Title : 0;
                const clampedRank = Math.max(syn.minRank, Math.min(syn.maxRank, rawRank));
                const bounds = ALECA_SYNDICATE_RANK_BOUNDS[String(clampedRank)];
                const cap = getSyndicateCap(syn, clampedRank);
                const inRank = bounds
                    ? Math.max(0, Math.min(cap, Math.round(rawStanding - bounds.min)))
                    : Math.max(0, Math.min(cap, Math.round(rawStanding)));

                syndicateState[synId].rank = clampedRank;
                syndicateState[synId].standing = inRank;
            }

            summary.syndicatesUpdated++;
        });

        saveSyndicateState();
        renderSyndicates();
    }

    // ---- 4. INCARNON GENESIS ----
    if (opts.syncIncarnons) {
        const ownedMisc = new Set();
        if (Array.isArray(inv.MiscItems)) {
            inv.MiscItems.forEach(m => {
                if (m && m.ItemType && (m.ItemCount === undefined || m.ItemCount > 0)) {
                    ownedMisc.add(_normPath(m.ItemType));
                }
            });
        }

        const installedGenesisWeapons = new Set();
        const weaponBuckets = [inv.LongGuns, inv.Pistols, inv.Melee];
        weaponBuckets.forEach(bucket => {
            if (!Array.isArray(bucket)) return;
            bucket.forEach(w => {
                if (w && w.ItemType && (((w.Features || 0) & 512) !== 0)) {
                    installedGenesisWeapons.add(_normPath(w.ItemType));
                }
            });
        });

        if (Array.isArray(inv.EvolutionProgress)) {
            inv.EvolutionProgress.forEach(ep => {
                if (ep && ep.ItemType) installedGenesisWeapons.add(_normPath(ep.ItemType));
            });
        }

        for (const [incId, spec] of Object.entries(ALECA_INCARNON_MAP)) {
            const installedId = `${incId}-installed`;
            const isInstalled = _hasAny(spec.weapons, installedGenesisWeapons);
            const hasAdapter = !!(spec.adapter && ownedMisc.has(_normPath(spec.adapter)));
            const isAcquired = isInstalled || hasAdapter;

            if (isInstalled) {
                checklistState[incId] = true;
                checklistState[installedId] = true;
                summary.incarnonsAcquired++;
                summary.incarnonsInstalled++;
            } else if (isAcquired) {
                checklistState[incId] = true;
                summary.incarnonsAcquired++;
                if (opts.exactMirror) delete checklistState[installedId];
            } else if (opts.exactMirror) {
                delete checklistState[incId];
                delete checklistState[installedId];
            }
        }
    }

    // ---- 5. DAILY & WEEKLY FLAGS (AUTO-DETECTABLE ONLY) ----
    if (opts.syncDailyWeekly) {
        if (typeof inv.DailyFocus === 'number' && inv.DailyFocus === 0) {
            checklistState['daily-focus-cap'] = true;
            summary.dailyWeeklyUpdated++;
        }
        if (Array.isArray(inv.CompletedSorties) && inv.CompletedSorties.length > 0) {
            checklistState['rep-daily-sortie'] = true;
            summary.dailyWeeklyUpdated++;
        }
        for (const [invField, cbId] of Object.entries(ALECA_DAILY_AFFILIATION_MAP)) {
            if (typeof inv[invField] === 'number' && inv[invField] === 0) {
                checklistState[cbId] = true;
                summary.dailyWeeklyUpdated++;
            }
        }
        if (Array.isArray(inv.Affiliations)) {
            const kahl = inv.Affiliations.find(a => a && a.Tag === 'KahlSyndicate');
            if (kahl && Array.isArray(kahl.WeeklyMissions) && kahl.WeeklyMissions.some(m => m && m.CompletedMission)) {
                checklistState['wk-kahl-mission'] = true;
                summary.dailyWeeklyUpdated++;
            }
        }
        // Search Pulses (5/week shared across EDA [2], ETA [2], and Netracells [1 each])
        const hasPulseData = (
            typeof inv.EntratiVaultCountLastPeriod === 'number' ||
            typeof inv.EntratiLabConquestCacheScoreMission === 'number' ||
            typeof inv.EchoesHexConquestCacheScoreMission === 'number'
        );
        if (hasPulseData) {
            const resetRaw = inv.EntratiVaultCountResetDate && inv.EntratiVaultCountResetDate.$date && inv.EntratiVaultCountResetDate.$date.$numberLong;
            const resetMs = resetRaw ? Number(resetRaw) : 0;
            const isCurrentWeek = !resetMs || resetMs > Date.now();

            if (isCurrentWeek) {
                const edaCleared = typeof inv.EntratiLabConquestCacheScoreMission === 'number' && inv.EntratiLabConquestCacheScoreMission > 0;
                const etaCleared = typeof inv.EchoesHexConquestCacheScoreMission === 'number' && inv.EchoesHexConquestCacheScoreMission > 0;

                if (edaCleared) checklistState['wk-eda'] = true;
                else if (opts.exactMirror) delete checklistState['wk-eda'];

                if (etaCleared) checklistState['wk-eta'] = true;
                else if (opts.exactMirror) delete checklistState['wk-eta'];

                const totalPulses = typeof inv.EntratiVaultCountLastPeriod === 'number'
                    ? Math.max(0, Math.min(5, inv.EntratiVaultCountLastPeriod))
                    : 0;
                const archimedeaPulses = (checklistState['wk-eda'] ? 2 : 0) + (checklistState['wk-eta'] ? 2 : 0);
                const targetNetracells = Math.max(0, Math.min(5 - archimedeaPulses, totalPulses - archimedeaPulses));

                // Recompute netracell run checkboxes cleanly so stale pulses don't block EDA/ETA
                for (let i = 1; i <= 5; i++) {
                    delete checklistState[`wk-netracell-${i}`];
                }
                for (let i = 1; i <= targetNetracells; i++) {
                    checklistState[`wk-netracell-${i}`] = true;
                }
                if (edaCleared || etaCleared || targetNetracells > 0) {
                    summary.dailyWeeklyUpdated++;
                }
            }
        }
    }

    // Persist checklist state and refresh UI
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checklistState));
    loadState();

    // Save last-sync metadata
    const meta = {
        syncedAt: new Date().toISOString(),
        account: summary.account,
        summary: {
            modsOwned: summary.modsOwned,
            modsTotal: summary.modsTotal,
            wfBaseOwned: summary.wfBaseOwned,
            wfPrimeOwned: summary.wfPrimeOwned,
            wfPartsOwned: summary.wfPartsOwned,
            syndicatesUpdated: summary.syndicatesUpdated,
            incarnonsAcquired: summary.incarnonsAcquired,
            incarnonsInstalled: summary.incarnonsInstalled,
            dailyWeeklyUpdated: summary.dailyWeeklyUpdated
        }
    };
    saveAlecaMeta(meta);
    updateAlecaHeaderBadge();

    return summary;
}

// ==================== UI CONTROLS, LIVE REFRESH & AUTO-WATCH ====================
function setAlecaStatus(message, type) {
    const el = document.getElementById('aleca-status');
    if (!el) return;
    el.textContent = message;
    el.className = 'modal-status' + (type ? ` ${type}` : '');
}

function formatShortNumber(n) {
    if (typeof n !== 'number') return '—';
    if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
    return n.toLocaleString();
}

function formatSyncTime(iso) {
    if (!iso) return '';
    try {
        const d = new Date(iso);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
        return '';
    }
}

function _getLocalAlecaCandidates() {
    const candidates = [];
    if (location.protocol === 'http:' || location.protocol === 'https:') {
        candidates.push('/api/alecaframe');
    }
    candidates.push('http://127.0.0.1:5500/api/alecaframe');
    candidates.push('http://127.0.0.1:5501/api/alecaframe');
    return Array.from(new Set(candidates));
}

async function detectLocalAlecaServer() {
    const candidates = _getLocalAlecaCandidates();
    for (let i = 0; i < candidates.length; i++) {
        const url = candidates[i];
        try {
            const resp = await fetch(`${url}?check=1`, { cache: 'no-store' });
            if (resp.ok) {
                const info = await resp.json();
                if (info && info.ok) {
                    alecaLocalEndpoint = url;
                    updateAlecaLinkedUi();
                    return url;
                }
            }
        } catch {
            // Try next candidate
        }
    }
    alecaLocalEndpoint = null;
    return null;
}

async function fetchFromLocalAlecaServer(isAutoPoll) {
    const endpoint = alecaLocalEndpoint || await detectLocalAlecaServer();
    if (!endpoint) return null;
    try {
        if (isAutoPoll) {
            const checkResp = await fetch(`${endpoint}?check=1`, { cache: 'no-store' });
            if (!checkResp.ok) return false;
            const info = await checkResp.json();
            if (info.lastModified === alecaLastModified && info.size === alecaLastSize) {
                return true;
            }
        }
        const resp = await fetch(endpoint, { cache: 'no-store' });
        if (!resp.ok) {
            setAlecaStatus('Local server could not find %LOCALAPPDATA%\\AlecaFrame\\lastData.dat.', 'error');
            return false;
        }
        const buffer = await resp.arrayBuffer();
        const lastMod = Number(resp.headers.get('X-Aleca-Last-Modified')) || Date.now();
        const fileSize = Number(resp.headers.get('X-Aleca-File-Size')) || buffer.byteLength;
        const fakeFile = {
            name: 'lastData.dat',
            lastModified: lastMod,
            size: fileSize,
            arrayBuffer: async () => buffer
        };
        return await processAlecaFile(fakeFile, isAutoPoll ? 'auto-watch' : 'local-sync');
    } catch (err) {
        if (!isAutoPoll) {
            setAlecaStatus(err && err.message ? `Local sync failed: ${err.message}` : 'Local sync failed.', 'error');
        }
        return false;
    }
}

function updateAlecaHeaderBadge() {
    const meta = loadAlecaMeta();
    const badge = document.getElementById('aleca-header-pill');
    const syncBtn = document.getElementById('aleca-sync-btn');
    if (badge) {
        if (meta && meta.syncedAt) {
            const mrText = meta.account && meta.account.mr !== null ? `MR ${meta.account.mr} • ` : '';
            const watchDot = alecaWatchTimer ? '<span class="aleca-live-dot" title="Auto-watching lastData.dat"></span>' : '';
            badge.innerHTML = `${watchDot}AlecaFrame: ${escapeHtml(mrText)}Synced ${escapeHtml(formatSyncTime(meta.syncedAt))}`;
            badge.style.display = 'inline-flex';
        } else {
            badge.style.display = 'none';
        }
    }
    if (syncBtn && !syncBtn.dataset.busy) {
        if (alecaLocalEndpoint || alecaFileHandle) {
            syncBtn.innerHTML = '&#8635; Sync AlecaFrame';
            syncBtn.classList.add('is-linked');
            syncBtn.title = alecaLocalEndpoint
                ? 'Sync now directly from %LOCALAPPDATA%\\AlecaFrame\\lastData.dat'
                : `Sync now using linked ${alecaFileHandle.name || 'lastData.dat'} & current settings`;
        } else {
            syncBtn.textContent = 'Sync AlecaFrame';
            syncBtn.classList.remove('is-linked');
            syncBtn.title = 'Run start.bat (node server.js) for 1-click direct sync from %LOCALAPPDATA%\\AlecaFrame\\lastData.dat';
        }
    }
}

let alecaFlashTimer = null;

function clearAlecaSyncFlash() {
    if (alecaFlashTimer) {
        clearTimeout(alecaFlashTimer);
        alecaFlashTimer = null;
    }
    const syncBtn = document.getElementById('aleca-sync-btn');
    if (syncBtn) {
        delete syncBtn.dataset.busy;
        syncBtn.disabled = false;
        syncBtn.classList.remove('is-synced', 'is-error');
    }
}

function flashAlecaSyncButton(ok, errorTitle, errorLabel) {
    const syncBtn = document.getElementById('aleca-sync-btn');
    if (!syncBtn) return;
    clearAlecaSyncFlash();
    syncBtn.dataset.busy = '1';
    if (ok) {
        syncBtn.innerHTML = '&#10003; Synced';
        syncBtn.classList.add('is-synced');
        alecaFlashTimer = setTimeout(() => {
            clearAlecaSyncFlash();
            updateAlecaHeaderBadge();
        }, 1800);
    } else {
        syncBtn.innerHTML = errorLabel ? errorLabel : '&#10005; Sync Failed';
        syncBtn.classList.add('is-error');
        if (errorTitle) syncBtn.title = errorTitle;
        alecaFlashTimer = setTimeout(() => {
            clearAlecaSyncFlash();
            updateAlecaHeaderBadge();
        }, 2500);
    }
}

async function quickSyncAlecaFrame() {
    const syncBtn = document.getElementById('aleca-sync-btn');
    if (syncBtn) {
        syncBtn.dataset.busy = '1';
        syncBtn.disabled = true;
        syncBtn.textContent = 'Syncing...';
    }

    // 1. Prefer direct local server sync (reads %LOCALAPPDATA%\AlecaFrame\lastData.dat with zero picker)
    const localResult = await fetchFromLocalAlecaServer(false);
    if (localResult !== null) {
        const statusEl = document.getElementById('aleca-status');
        flashAlecaSyncButton(localResult, statusEl ? statusEl.textContent : 'Local sync failed');
        return;
    }

    // 2. Fallback to linked FileSystemFileHandle (if linked from a non-AppData folder)
    if (alecaFileHandle) {
        const ok = await refreshLinkedAlecaFile(false);
        const statusEl = document.getElementById('aleca-status');
        flashAlecaSyncButton(ok, statusEl ? statusEl.textContent : 'Sync failed');
        return;
    }

    // 3. No local server and no linked handle — do NOT open modal or file picker
    flashAlecaSyncButton(
        false,
        'Run start.bat (node server.js) so Sync reads %LOCALAPPDATA%\\AlecaFrame\\lastData.dat directly without a file picker.',
        'Start server.js'
    );
}

function renderAlecaSummaryBox(summary) {
    const box = document.getElementById('aleca-summary-box');
    if (!box) return;
    if (!summary) {
        box.style.display = 'none';
        return;
    }

    const acc = summary.account || {};
    const accPills = [];
    if (acc.mr !== null && acc.mr !== undefined) accPills.push(`<span class="aleca-stat-pill">MR <strong>${acc.mr}</strong></span>`);
    if (acc.platinum !== null && acc.platinum !== undefined) accPills.push(`<span class="aleca-stat-pill">Plat <strong>${acc.platinum.toLocaleString()}</strong></span>`);
    if (acc.credits !== null && acc.credits !== undefined) accPills.push(`<span class="aleca-stat-pill">Credits <strong>${formatShortNumber(acc.credits)}</strong></span>`);
    if (acc.endo !== null && acc.endo !== undefined) accPills.push(`<span class="aleca-stat-pill">Endo <strong>${formatShortNumber(acc.endo)}</strong></span>`);
    if (acc.trades !== null && acc.trades !== undefined) accPills.push(`<span class="aleca-stat-pill">Trades Left <strong>${acc.trades}</strong></span>`);

    let diagHtml = '';
    if (summary.unmatchedSyndicates && summary.unmatchedSyndicates.length > 0) {
        diagHtml = `
            <details class="aleca-diag">
                <summary>Diagnostics: ${summary.unmatchedSyndicates.length} unrecognized syndicate tag(s)</summary>
                <div class="aleca-diag-list">${summary.unmatchedSyndicates.map(s => `<code>${escapeHtml(s)}</code>`).join('')}</div>
            </details>
        `;
    }

    box.innerHTML = `
        ${accPills.length ? `<div class="aleca-account-strip">${accPills.join('')}</div>` : ''}
        <div class="aleca-result-grid">
            <div class="aleca-result-item"><span>Essential Mods</span><strong>${summary.modsOwned} / ${summary.modsTotal}</strong></div>
            <div class="aleca-result-item"><span>Warframes (Base / Prime)</span><strong>${summary.wfBaseOwned} / ${summary.wfPrimeOwned}</strong></div>
            <div class="aleca-result-item"><span>Foundry Parts Found</span><strong>${summary.wfPartsOwned}</strong></div>
            <div class="aleca-result-item"><span>Syndicates Synced</span><strong>${summary.syndicatesUpdated}</strong></div>
            <div class="aleca-result-item"><span>Incarnons (Acq / Inst)</span><strong>${summary.incarnonsAcquired} / ${summary.incarnonsInstalled}</strong></div>
            <div class="aleca-result-item"><span>Daily / Weekly Flags</span><strong>${summary.dailyWeeklyUpdated}</strong></div>
        </div>
        ${diagHtml}
    `;
    box.style.display = 'block';
}

function updateAlecaLinkedUi() {
    const linkedBar = document.getElementById('aleca-linked-bar');
    const linkedName = document.getElementById('aleca-linked-name');
    const linkBtn = document.getElementById('aleca-link-btn');
    const chooseLabel = document.getElementById('aleca-choose-file-label');
    const hasFsApi = typeof window.showOpenFilePicker === 'function';

    if (linkBtn) {
        linkBtn.style.display = hasFsApi ? 'inline-flex' : 'none';
        linkBtn.textContent = alecaFileHandle ? 'Change Linked File' : 'Link File (Non-AppData)';
    }
    if (chooseLabel) {
        chooseLabel.style.display = 'inline-flex';
    }

    if (linkedBar && linkedName) {
        if (alecaLocalEndpoint) {
            linkedName.textContent = '%LOCALAPPDATA%\\AlecaFrame\\lastData.dat (Local Server)';
            linkedBar.style.display = 'flex';
        } else if (alecaFileHandle) {
            linkedName.textContent = alecaFileHandle.name || 'lastData.dat';
            linkedBar.style.display = 'flex';
        } else {
            linkedBar.style.display = 'none';
        }
    }

    clearAlecaSyncFlash();
    updateAlecaHeaderBadge();
}

function getAlecaOptionsFromModal() {
    const readCb = (id, fallback) => {
        const el = document.getElementById(id);
        return el ? el.checked : fallback;
    };
    return {
        syncMods: readCb('aleca-opt-mods', true),
        syncWarframes: readCb('aleca-opt-warframes', true),
        countMasteredFrames: readCb('aleca-opt-mastered', true),
        syncSyndicates: readCb('aleca-opt-syndicates', true),
        syncIncarnons: readCb('aleca-opt-incarnons', true),
        syncDailyWeekly: readCb('aleca-opt-dailyweekly', true),
        exactMirror: readCb('aleca-opt-exact', false),
        autoWatch: readCb('aleca-opt-autowatch', false)
    };
}

function applyAlecaOptionsToModal() {
    const opts = loadAlecaSettings();
    const setCb = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.checked = !!val;
    };
    setCb('aleca-opt-mods', opts.syncMods);
    setCb('aleca-opt-warframes', opts.syncWarframes);
    setCb('aleca-opt-mastered', opts.countMasteredFrames);
    setCb('aleca-opt-syndicates', opts.syncSyndicates);
    setCb('aleca-opt-incarnons', opts.syncIncarnons);
    setCb('aleca-opt-dailyweekly', opts.syncDailyWeekly);
    setCb('aleca-opt-exact', opts.exactMirror);
    setCb('aleca-opt-autowatch', opts.autoWatch);
}

function onAlecaOptionChange() {
    const opts = getAlecaOptionsFromModal();
    saveAlecaSettings(opts);
    syncAlecaAutoWatchState(opts.autoWatch);
}

async function processAlecaFile(file, sourceLabel) {
    if (alecaIsSyncing) return false;
    alecaIsSyncing = true;
    try {
        setAlecaStatus(`Decrypting ${file.name}...`, '');
        const buffer = await file.arrayBuffer();
        const inv = await decryptAlecaFrameBuffer(buffer);
        const opts = getAlecaOptionsFromModal();
        saveAlecaSettings(opts);
        const summary = applyAlecaInventory(inv, opts);

        alecaLastModified = file.lastModified || 0;
        alecaLastSize = file.size || 0;

        renderAlecaSummaryBox(summary);
        const label = sourceLabel ? ` (${sourceLabel})` : '';
        setAlecaStatus(`Synced successfully from ${file.name}${label} at ${formatSyncTime(new Date().toISOString())}!`, 'success');
        return true;
    } catch (err) {
        setAlecaStatus(err && err.message ? err.message : 'Failed to parse AlecaFrame file.', 'error');
        return false;
    } finally {
        alecaIsSyncing = false;
    }
}

async function linkAlecaFile() {
    if (typeof window.showOpenFilePicker !== 'function') {
        setAlecaStatus('Live file linking requires Chrome or Edge. Use "Choose File" or drag-and-drop below.', 'error');
        return 'unsupported';
    }
    try {
        const [handle] = await window.showOpenFilePicker({
            multiple: false,
            types: [{
                description: 'AlecaFrame / Warframe Inventory',
                accept: {
                    'application/octet-stream': ['.dat'],
                    'application/json': ['.json']
                }
            }]
        });
        if (!handle) return false;
        alecaFileHandle = handle;
        await saveStoredFileHandle(handle);
        updateAlecaLinkedUi();

        const file = await handle.getFile();
        const ok = await processAlecaFile(file, 'linked');

        const opts = getAlecaOptionsFromModal();
        if (opts.autoWatch) {
            syncAlecaAutoWatchState(true);
        }
        return ok;
    } catch (err) {
        if (err && err.name === 'AbortError') return 'aborted';
        if (err && err.name === 'SecurityError') return 'unsupported';
        setAlecaStatus(err && err.message ? `Could not link file: ${err.message}` : 'Could not link file.', 'error');
        return false;
    }
}

async function refreshLinkedAlecaFile(isAutoPoll) {
    if (alecaLocalEndpoint) {
        return await fetchFromLocalAlecaServer(isAutoPoll);
    }
    if (!alecaFileHandle) {
        if (!isAutoPoll) setAlecaStatus('No linked file yet. Click "Link lastData.dat" first.', 'error');
        return false;
    }
    try {
        if (typeof alecaFileHandle.queryPermission === 'function') {
            let perm = await alecaFileHandle.queryPermission({ mode: 'read' });
            if (perm !== 'granted') {
                if (isAutoPoll) return false; // Cannot prompt during background poll
                perm = await alecaFileHandle.requestPermission({ mode: 'read' });
                if (perm !== 'granted') {
                    setAlecaStatus('Read permission was denied for the linked file.', 'error');
                    return false;
                }
            }
        }
        const file = await alecaFileHandle.getFile();
        if (isAutoPoll && file.lastModified === alecaLastModified && file.size === alecaLastSize) {
            return true; // File unchanged since last sync
        }
        return await processAlecaFile(file, isAutoPoll ? 'auto-watch' : 'refreshed');
    } catch (err) {
        if (!isAutoPoll) {
            setAlecaStatus(err && err.message ? `Refresh failed: ${err.message}` : 'Refresh failed.', 'error');
        }
        return false;
    }
}

async function unlinkAlecaFile() {
    alecaFileHandle = null;
    alecaLastModified = 0;
    alecaLastSize = 0;
    syncAlecaAutoWatchState(false);
    const watchCb = document.getElementById('aleca-opt-autowatch');
    if (watchCb) watchCb.checked = false;
    const opts = getAlecaOptionsFromModal();
    opts.autoWatch = false;
    saveAlecaSettings(opts);
    await clearStoredFileHandle();
    updateAlecaLinkedUi();
    setAlecaStatus('Unlinked local file handle.', '');
}

function syncAlecaAutoWatchState(enabled) {
    if (alecaWatchTimer) {
        clearInterval(alecaWatchTimer);
        alecaWatchTimer = null;
    }
    if (enabled && (alecaLocalEndpoint || alecaFileHandle)) {
        alecaWatchTimer = setInterval(() => {
            if (alecaLocalEndpoint) {
                fetchFromLocalAlecaServer(true);
            } else {
                refreshLinkedAlecaFile(true);
            }
        }, ALECA_WATCH_INTERVAL_MS);
    }
    updateAlecaHeaderBadge();
}

function copyAlecaPath() {
    const onCopied = () => setAlecaStatus('Copied path! Paste it into the Open File dialog address/filename bar and hit Enter.', 'success');
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(ALECA_DEFAULT_PATH)
            .then(onCopied)
            .catch(() => setAlecaStatus(`Path: ${ALECA_DEFAULT_PATH}`, ''));
    } else {
        setAlecaStatus(`Path: ${ALECA_DEFAULT_PATH}`, '');
    }
}

function openAlecaModal() {
    const modal = document.getElementById('aleca-modal');
    if (!modal) return;
    applyAlecaOptionsToModal();
    updateAlecaLinkedUi();

    const meta = loadAlecaMeta();
    if (meta && meta.summary) {
        renderAlecaSummaryBox(Object.assign({}, meta.summary, { account: meta.account }));
    }

    modal.classList.add('open');
}

function closeAlecaModal() {
    const modal = document.getElementById('aleca-modal');
    if (modal) modal.classList.remove('open');
}

async function initAlecaFrameSync() {
    const modal = document.getElementById('aleca-modal');
    if (!modal) return;

    applyAlecaOptionsToModal();
    updateAlecaHeaderBadge();

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAlecaModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeAlecaModal();
        }
    });

    const fileInput = document.getElementById('aleca-file-input');
    if (fileInput) {
        fileInput.addEventListener('change', async (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const ok = await processAlecaFile(file, 'uploaded');
            fileInput.value = '';
            flashAlecaSyncButton(ok);
        });
    }

    const dropzone = document.getElementById('aleca-dropzone');
    if (dropzone) {
        ['dragenter', 'dragover'].forEach(evt => {
            dropzone.addEventListener(evt, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.add('dragover');
            });
        });
        ['dragleave', 'drop'].forEach(evt => {
            dropzone.addEventListener(evt, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.remove('dragover');
            });
        });
        dropzone.addEventListener('drop', async (e) => {
            const items = e.dataTransfer && e.dataTransfer.items;
            if (items && items.length > 0 && typeof items[0].getAsFileSystemHandle === 'function') {
                try {
                    const handle = await items[0].getAsFileSystemHandle();
                    if (handle && handle.kind === 'file') {
                        alecaFileHandle = handle;
                        await saveStoredFileHandle(handle);
                        updateAlecaLinkedUi();
                        const file = await handle.getFile();
                        await processAlecaFile(file, 'linked');
                        if (getAlecaOptionsFromModal().autoWatch) {
                            syncAlecaAutoWatchState(true);
                        }
                        return;
                    }
                } catch {
                    // Fall through to standard file drop
                }
            }
            const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
            if (file) processAlecaFile(file, 'dropped');
        });
    }

    // Check if local server.js is running for 1-click direct sync from %LOCALAPPDATA%\AlecaFrame\lastData.dat
    const localUrl = await detectLocalAlecaServer();
    if (localUrl && loadAlecaSettings().autoWatch) {
        syncAlecaAutoWatchState(true);
    }

    // Attempt to restore previously linked FileSystemFileHandle from IndexedDB
    if (typeof window.showOpenFilePicker === 'function') {
        const storedHandle = await loadStoredFileHandle();
        if (storedHandle) {
            alecaFileHandle = storedHandle;
            updateAlecaLinkedUi();
            // If read permission is already granted and autoWatch is on, resume silently
            try {
                if (typeof storedHandle.queryPermission === 'function') {
                    const perm = await storedHandle.queryPermission({ mode: 'read' });
                    if (perm === 'granted' && loadAlecaSettings().autoWatch) {
                        syncAlecaAutoWatchState(true);
                    }
                }
            } catch {
                // Permission will be requested on next manual Refresh click
            }
        }
    }
}
